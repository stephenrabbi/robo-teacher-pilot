// One local Web Audio output; avatar only observes the same decoded PCM.
// The caller confirms the file is authorised teacher speech for the active step.
export function createRecordedNarration({createContext,onState=()=>{}}){
 let context=null,avatar=null,active=null,generation=0,disposed=false,starting=false;
 const report=(state,kind=null,message='')=>onState({state,kind,message});
 function stop(message='Recording stopped.'){
  const previous=active;active=null;starting=false;const id=++generation;
  avatar?.reset({requestId:id});
  if(previous){previous.node.onended=null;try{previous.node.stop()}catch{}previous.node.disconnect()}
  report('idle',null,message);
 }
 async function decode(file){
  if(disposed||!file||!Number.isFinite(file.size)||file.size<=0||file.size>5*1024*1024)throw Error('Choose an approved recording up to 5 MB.');
  context??=createContext();await context.resume();
  const buffer=await context.decodeAudioData(await file.arrayBuffer());
  if(disposed||!buffer||!Number.isFinite(buffer.duration)||buffer.duration<=0||buffer.duration>12)throw Error('Use an approved clip of up to 12 seconds.');
  return buffer;
 }
 function pause(){
  if(!active){if(starting)stop();return null;}
  const a=active,offset=Math.max(0,Math.min(a.buffer.duration-.001,a.offset+Math.max(0,context.currentTime-a.start)));
  const mark=Object.freeze({type:'recording',buffer:a.buffer,offset,kind:a.kind});
  stop('Recording paused at its saved audio offset.');return mark;
 }
 async function start(buffer,offset=0,{kind='lesson',onEnd=()=>{}}={}){
  if(disposed||!context||!buffer||!Number.isFinite(offset)||offset<0||offset>=buffer.duration)return false;
  stop();const id=++generation;starting=true;report('starting',kind,'Preparing approved recording…');
  try{
   await context.resume();if(disposed||id!==generation)return false;
   const node=context.createBufferSource();node.buffer=buffer;node.connect(context.destination);
   const start=context.currentTime+.06;
   const owned={node,buffer,offset,start,kind,id};active=owned;starting=false;
   node.onended=()=>{
    if(active!==owned||id!==generation)return;active=null;node.disconnect();avatar?.reset({requestId:++generation});
    report('complete',kind,'Approved recording finished.');onEnd();
   };
   node.start(start,offset);
   avatar?.observe({context,buffer,startAt:start,offset,requestId:id});
   report('speaking',kind,'Playing approved local recording.');return true;
  }catch{if(id===generation){stop();report('error',kind,'Local recording could not play. Read the text instead.')}return false}
 }
 return Object.freeze({decode,start,stop,pause,get active(){return starting||Boolean(active)},setAvatar(value){if(active||starting)throw Error('Stop recording before mounting avatar');avatar=value},dispose(){stop();disposed=true;avatar=null;void context?.close().catch(()=>{})}});
}
