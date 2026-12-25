// Opt-in single-interruption VAD gate, no recognizer, recording or uploads.
// Requires headphone confirmation and the browser's echo cancellation setting.
export function createInterruptionTrial({open,onCandidate,onState=()=>{}}){
 let epoch=0,detector=null,controller=null,starting=false;
 const notify=(state,message)=>onState({state,message});
 function stop(message='Interruption microphone off.'){
  epoch++;starting=false;const owned=detector;detector=null;const pending=controller;controller=null;
  pending?.abort();owned?.stop();notify('off',message);
 }
 async function start({headphonesConfirmed=false,isTeaching}={}){
  if(starting||detector)return false;
  if(!headphonesConfirmed||typeof isTeaching!=='function'){notify('off','Headphones are required for this trial.');return false}
  const id=++epoch;controller=new AbortController();starting=true;notify('starting','Loading local microphone detector…');
  try{
   const d=await open({signal:controller.signal,onEvent:event=>{
    if(id!==epoch||!detector?.echoCancellation||event.event!=='start'||!isTeaching())return;
    stop('Speech detected; interruption microphone released.');onCandidate();
   },onError:()=>{if(id===epoch)stop('Local microphone unavailable. Use manual interruption.')},
   onStop:()=>{if(id===epoch&&detector)stop('Interruption microphone released.')}});
   if(id!==epoch){d.stop();return false}
   if(d.stopped){d.stop();stop('Interruption microphone released.');return false}
   if(d.echoCancellation!==true){d.stop();stop('Echo cancellation unavailable. Use manual interruption.');return false}
   detector=d;starting=false;notify('ready','Microphone ready. Speak to pause while the teacher is speaking.');return true;
  }catch{if(id===epoch)stop('Permission or local model unavailable. Use manual interruption.');return false}
 }
 return Object.freeze({start,stop,get active(){return starting||!!detector},get ready(){return !!detector&&!starting}});
}
