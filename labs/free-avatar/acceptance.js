import {createPassiveAvatar} from './passive-avatar';
import {openLocalVad} from './local-vad';
const $=id=>document.getElementById(id);
let context,lesson,answer,avatar,active,detector,controller,phase='idle',epoch=0,requests=0,checkpoint=0,avatarLoading=false,micLoading=false;
const status=t=>$('status').textContent=t;
function controls(){
 $('prepare').disabled=phase!=='idle';
 $('avatar-load').disabled=avatarLoading||!!avatar;
 $('mic').disabled=!$('headphones').checked||micLoading||!!detector||!['ready'].includes(phase);
 $('headphones').disabled=micLoading||!!detector||!['idle','ready','complete'].includes(phase);
 $('play').disabled=!['ready','complete'].includes(phase)||micLoading;
 $('interrupt').disabled=phase!=='teaching';
 $('answer').disabled=phase!=='interrupted';
 document.body.dataset.phase=phase;
}
function micOff(){
 const stop=detector;detector=null;const pending=controller;controller=null;micLoading=false;
 pending?.abort();stop?.stop();$('mic-state').textContent='Microphone off.';
}
function stopAudio(){
 const current=active;active=null;avatar?.reset({requestId:++requests});
 if(current){try{current.node.stop()}catch{}current.node.disconnect()}
}
function board(original=true){$('board').textContent=original?'x − 2 = 5':'x = 7';$('detail').textContent=original?'Get x on its own.':'Check: 7 − 2 = 5';}
async function clip(name){
 const response=await fetch('./acceptance-assets/'+name+'.wav');
 if(!response.ok)throw Error('Recording unavailable');
 return context.decodeAudioData(await response.arrayBuffer());
}
$('prepare').onclick=async()=>{
 if(phase!=='idle')return;const token=++epoch;phase='loading';controls();status('Preparing local recordings…');
 try{
  context??=new AudioContext({sampleRate:24000});await context.resume();
  const [intro,step,check]=await Promise.all(['simple-equations-intro','add-two-both-sides','simple-equations-check'].map(clip));
  if(token!==epoch)return;
  // Join existing recordings without changing their audio samples.
  lesson=context.createBuffer(1,intro.length+step.length,context.sampleRate);
  lesson.copyToChannel(intro.getChannelData(0),0);lesson.copyToChannel(step.getChannelData(0),0,intro.length);
  answer=check;phase='ready';status('Ready. Play the lesson or enable the microphone first.');
 }catch{if(token===epoch){phase='idle';status('Could not prepare audio. Try again.')}}finally{controls()}
};
$('avatar-load').onclick=async()=>{
 if(avatarLoading||avatar)return;avatarLoading=true;const token=epoch;controls();
 const panel=$('avatar');panel.hidden=false;$('portrait').hidden=true;
 try{
  const loaded=await createPassiveAvatar(panel,frame=>{panel.dataset.mouthActivity=String(Math.round(frame.renderedActivity*100))});
  if(token!==epoch){loaded.dispose();panel.hidden=true;$('portrait').hidden=false;return}
  avatar=loaded;$('avatar-load').textContent='Experimental avatar loaded';
  if(active)avatar.observe({context,buffer:active.buffer,startAt:active.start,offset:active.offset,requestId:active.id});
 }catch{panel.hidden=true;$('portrait').hidden=false;$('avatar-load').textContent='3D unavailable — retry'}finally{avatarLoading=false;controls()}
};
$('headphones').onchange=controls;
$('mic').onclick=async()=>{
 if(phase!=='ready'||!$('headphones').checked||micLoading||detector)return;
 const token=epoch;micLoading=true;const signalController=new AbortController();controller=signalController;controls();$('mic-state').textContent='Loading local speech detector…';
 try{
  const d=await openLocalVad({signal:signalController.signal,onEvent:data=>{
   if(token===epoch&&detector?.echoCancellation&&data.event==='start'&&phase==='teaching')interrupt('Speech detected locally');
  },onError:()=>{if(token===epoch){micOff();controls();$('mic-state').textContent='Microphone unavailable; use manual interruption.'}}});
  if(token!==epoch||signalController.signal.aborted){d.stop();return}
  if(!d.echoCancellation){d.stop();micOff();$('mic-state').textContent='Echo cancellation unavailable; use manual interruption.';return}
  detector=d;$('mic-state').textContent='Microphone on. Speak during the lesson.';
 }catch{if(token===epoch){micOff();$('mic-state').textContent='Permission or model unavailable; use manual interruption.'}}
 finally{if(token===epoch){micLoading=false;controls()}}
};
function play(buffer,offset,kind){
 stopAudio();const node=context.createBufferSource();node.buffer=buffer;
 const start=context.currentTime+.06,id=++requests;
 const current={node,buffer,start,offset,id};active=current;node.connect(context.destination);
 node.onended=()=>{node.disconnect();if(active!==current)return;active=null;avatar?.reset({requestId:++requests});
  if(kind==='answer'){board();phase='teaching';status('Resuming original lesson at '+checkpoint.toFixed(2)+' s.');play(lesson,checkpoint,'lesson')}
  else{phase='complete';micOff();status('Lesson complete. Replay to try again.')}controls();
 };
 node.start(start,offset);avatar?.observe({context,buffer,startAt:start,offset,requestId:id});
}
$('play').onclick=async()=>{
 if(!['ready','complete'].includes(phase)||micLoading)return;
 const token=epoch;try{await context.resume();if(token!==epoch||!['ready','complete'].includes(phase))return;checkpoint=0;board();$('checkpoint').textContent='Resume checkpoint: —';phase='teaching';play(lesson,0,'lesson');status('Teaching — speak or interrupt manually.');controls()}catch{status('Audio unavailable. Reset and retry.')}
};
function interrupt(reason){
 if(phase!=='teaching'||!active)return;
 checkpoint=Math.max(0,Math.min(lesson.duration-.01,active.offset+context.currentTime-active.start));
 stopAudio();micOff();phase='interrupted';status(reason+'. Lesson paused.');$('checkpoint').textContent='Resume checkpoint: '+checkpoint.toFixed(2)+' s';controls();
}
$('interrupt').onclick=()=>interrupt('Manual interruption');
$('answer').onclick=()=>{
 if(phase!=='interrupted')return;phase='answering';board(false);status('Playing the prerecorded sample answer.');play(answer,0,'answer');controls();
};
function reset(){
 ++epoch;stopAudio();micOff();phase=lesson?'ready':'idle';checkpoint=0;board();$('checkpoint').textContent='Resume checkpoint: —';status('Stopped. No queued audio or microphone capture.');controls();
}
$('reset').onclick=reset;
document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
window.addEventListener('pagehide',()=>{reset();avatar?.dispose();void context?.close()});
controls();
