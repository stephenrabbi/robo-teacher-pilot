// Owns optional local media, consent and generation; one output at a time.
export function createSchoolMedia({load,container,createContext,onState=()=>{},onCandidate=()=>{},isTeaching=()=>false,isNarrating=()=>false,visible=()=>true}){
 let runtime=null,avatar=null,recorded=null,trial=null,loading=false,generation=0,buffer=null,consent=false,selected=false,armTimer=null,armEpoch=0;
 const report=(state,message)=>onState({state,message});
 function disarm(){armEpoch++;clearTimeout(armTimer);armTimer=null;trial?.stop()}
 function stop(){disarm();recorded?.stop();report('idle','Local media stopped.')}
 function clear(){generation++;stop();buffer=null;consent=false;selected=false;report('idle','Choose an approved recording for this step.')}
 async function enable(){
  if(runtime||loading||!visible())return !!runtime;
  loading=true;const token=generation;report('loading','Loading optional local 3D teacher…');
  let next=null;
  try{
   const imported=await load();if(token!==generation||!visible())return false;
   next=await imported.createPassiveAvatar(container);
   if(token!==generation||!visible()){next.dispose();return false}
   avatar=next;runtime=imported;
   recorded=runtime.createRecordedNarration({createContext,onState:({state,message})=>{
    if(['complete','error','unavailable'].includes(state))disarm();
    report(state,message);
   }});recorded.setAvatar(avatar);
   trial=runtime.createInterruptionTrial({open:opts=>runtime.openLocalVad({...opts,base:new URL('/school-library/runtime/vad-assets/',location.origin).href}),onCandidate,onState:({state,message})=>report('vad-'+state,message)});
   report('ready','3D teacher ready. Choose an approved recording.');return true;
  }catch{next?.dispose();avatar=null;runtime=null;report('error','3D unavailable. Continue with text or installed voice.');return false}
  finally{loading=false;report('refresh','')}
 }
 function setConsent(value){if(!value)clear();else consent=true;report('refresh','')}
 async function select(file){
  if(!recorded||!consent||!file||!visible())return false;
  const token=++generation;buffer=null;selected=false;stop();
  try{const decoded=await recorded.decode(file);if(token!==generation||!consent||!visible())return false;buffer=decoded;selected=true;report('ready','Approved local clip ready.');return true}
  catch{if(token===generation)report('error','Choose supported teacher audio up to 12 seconds and 5 MB.');return false}
 }
 function play(){if(!recorded||!consent||!selected||!isTeaching()||!visible())return false;return recorded.start(buffer,0,{kind:'lesson'})}
 function pause(){disarm();return recorded?.pause()??null}
 function resume(mark){if(!consent||!recorded||mark?.type!=='recording'||mark.buffer!==buffer||!isTeaching()||!visible())return false;return recorded.start(mark.buffer,mark.offset,{kind:'lesson'})}
 async function arm(headphones){if(!trial||trial.active||!headphones||!isTeaching()||!visible())return false;const token=++armEpoch;clearTimeout(armTimer);armTimer=setTimeout(()=>{if(token===armEpoch){disarm();report('vad-off','Interruption trial timed out. Arm again if needed.')}},45000);const ok=await trial.start({headphonesConfirmed:true,isTeaching:()=>isTeaching()&&isNarrating()});if(token!==armEpoch)return false;if(!ok)disarm();return ok}
 return Object.freeze({enable,clear,stop,pause,resume,setConsent,select,play,arm,disarm,
 get ready(){return !!runtime},get loading(){return loading},get active(){return !!recorded?.active},get hasRecording(){return consent&&selected},get armed(){return !!trial?.active},
 dispose(){clear();recorded?.dispose();avatar?.dispose();recorded=null;avatar=null;runtime=null;trial=null}});
}
