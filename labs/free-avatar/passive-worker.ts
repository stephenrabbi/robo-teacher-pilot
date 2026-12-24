import {parseVisemeModel, type VisemeModel} from './vendor/talking-avatar/visemeModel';
import {VisemeDetector, type VisemeEvent} from './vendor/talking-avatar/visemeDetector';
import modelUrl from '@interviewflowai/talking-avatar/viseme-model.bin?url';

let model: VisemeModel | null = null;
let newestGeneration=0,queue=Promise.resolve();
// Publish bounded partial results so a long audio chunk never has to finish
// analysing before its first mouth movement. Yield between blocks so reset
// can cancel remaining work from an interrupted utterance.
async function analyse(data: any){
  const {generation,requestId,serial,start,end,sampleRate,samples}=data;
  const metadata={generation,requestId,serial,start};
  try{
    if(!model||!(samples instanceof Float32Array)||samples.length>sampleRate*4)throw Error('invalid PCM');
    const events: VisemeEvent[]=[];
    const detector=new VisemeDetector(model,sampleRate,start,e=>events.push(e));
    const block=Math.max(1,Math.round(sampleRate*.2));
    let last:VisemeEvent|undefined, cursor=0;
    for(let i=0;i<samples.length;i+=block){
      if(generation!==newestGeneration){self.postMessage({type:'cancelled',...metadata,complete:true});return;}
      const next=Math.min(samples.length,i+block);
      detector.push(samples.subarray(i,next));
      const complete=next===samples.length;
      if(complete)detector.flush();
      const newly=events.slice(cursor);
      // Include one carry event for a long held viseme even if older partial
      // results arrived too late to render. Main timeline deduplicates.
      const report=last?[last,...newly]:newly;
      if(newly.length)last=newly.at(-1);
      cursor=events.length;
      self.postMessage({type:'visemes',...metadata,end:complete?end:Math.min(end,start+next*1000/sampleRate),events:report,complete});
      if(!complete)await new Promise<void>(resolve=>setTimeout(resolve,0));
    }
  }catch{self.postMessage({type:'failed-chunk',...metadata,complete:true})}
}
self.onmessage=async ({data})=>{
  if(data.type==='init'){
    try{
      const response=await fetch(modelUrl);
      if(!response.ok)throw Error('model unavailable');
      model=parseVisemeModel(await response.arrayBuffer());self.postMessage({type:'ready'});
    }catch{self.postMessage({type:'failed'})}
    return;
  }
  if(data.type==='reset'){newestGeneration=data.generation;return;}
  if(data.type==='analyse')queue=queue.then(()=>analyse(data));
};
