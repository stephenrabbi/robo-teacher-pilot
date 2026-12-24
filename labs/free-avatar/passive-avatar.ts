import {AvatarRenderer} from './vendor/talking-avatar/renderer';
import {buildSegments,mouthAt,isSpeakingAt} from './vendor/talking-avatar/coarticulation';
import avatarUrl from '@interviewflowai/talking-avatar/avatars/female.glb?url';
import {createPassiveTimeline} from './passive-timeline.mjs';

type Observation = {context: AudioContext,buffer: AudioBuffer,startAt:number,offset:number,requestId:number};
export async function createPassiveAvatar(container:HTMLElement) {
  const timeline=createPassiveTimeline();
  let context:AudioContext|null=null, requestId:number|null=null, generation=0, serial=0;
  let disposed=false, workerReady=false;
  const pending=new Set<number>();
  const heardMs=()=>{
    if(!context)return 0;
    const stamp=context.state==='running'?context.getOutputTimestamp?.():undefined;
    return stamp?.contextTime && stamp.performanceTime
      ?stamp.contextTime*1000+performance.now()-stamp.performanceTime
      :(context.currentTime-(context.outputLatency||0))*1000;
  };
  const renderer=new AvatarRenderer(container,()=>{
    const now=heardMs();
    const events=timeline.frame(now,context?.state==='running');
    return {visemes:events.length?mouthAt(buildSegments(events),now):{},mode:events.length&&isSpeakingAt(events,now)?'speaking':'listening'};
  });
  const worker=new Worker(new URL('./passive-worker.ts',import.meta.url),{type:'module'});
  let rejectInit:(reason:Error)=>void=()=>{};
  const init=new Promise<void>((resolve,reject)=>{
    rejectInit=reject;
    worker.onmessage=({data})=>{
      if(data.type==='ready'){workerReady=true;resolve();return}
      if(data.type==='failed'){reject(Error('Local model failed to load'));return}
      pending.delete(data.serial);
      if(disposed||data.generation!==generation||data.requestId!==requestId)return;
      if(data.type==='visemes')timeline.add(requestId,data.events,data.start,data.end,heardMs());
    };
    worker.onerror=()=>{workerReady=false;timeline.reset(requestId);reject(Error('Local worker failed'));};
    worker.postMessage({type:'init'});
  });
  const timer=setTimeout(()=>rejectInit(Error('Local model initialization timed out')),15000);
  try{await Promise.all([renderer.load(avatarUrl),init]);}
  catch(error){worker.terminate();renderer.dispose();throw error}
  finally{clearTimeout(timer)}
  function reset(detail:{requestId:number}){
    ++generation;requestId=detail.requestId;context=null;timeline.reset(requestId);
    // Keep outstanding IDs until returned; prevents unbounded worker backlog.
  }
  return {
    reset,
    observe(detail:Observation){
      if(disposed||!workerReady)return;
      if(requestId!==detail.requestId||context!==detail.context) {
        reset({requestId:detail.requestId}); context=detail.context;
      }
      const {buffer,startAt,offset}=detail;
      const rate=buffer.sampleRate;
      if(!(rate>0) || !Number.isFinite(startAt) || !Number.isFinite(offset) || offset<0 || offset>=buffer.duration)return;
      const channel=buffer.getChannelData(0);
      const from=Math.floor(offset*rate);
      // A slow device skips visual analysis instead of delaying audio or chewing through an unlimited queue.
      for(let i=from;i<channel.length&&pending.size<4;i+=rate*4){
        const samples=channel.slice(i,Math.min(channel.length,i+rate*4));
        const start=(startAt+(i-from)/rate)*1000,end=start+samples.length/rate*1000;
        if(end<=heardMs())continue;
        const id=++serial;pending.add(id);
        try{worker.postMessage({type:'analyse',generation,requestId,serial:id,start,end,sampleRate:rate,samples},[samples.buffer]);}
        catch{pending.delete(id)}
      }
    },
    dispose(){disposed=true;++generation;worker.terminate();renderer.dispose();timeline.reset();pending.clear();}
  };
}
