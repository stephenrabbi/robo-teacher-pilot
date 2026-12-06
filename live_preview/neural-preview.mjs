import {NeuralLessonVoiceBridge} from './neural_lesson_voice_bridge.mjs';
const $=id=>document.getElementById(id);
let bridge=null, transport=null, connecting=false, phaseNow='closed';
const lesson=$('lesson');
lesson.addEventListener('play',()=>{if(['starting','recording','thinking','speaking'].includes(phaseNow))lesson.pause();});
function update(phase){
  phaseNow=phase;
  lesson.controls=!['starting','recording','thinking','speaking'].includes(phase);
  $('status').textContent=({ready:'Ready to ask',recording:'Listening…',thinking:'Thinking…',speaking:'Teacher answering…',closed:'Disconnected'})[phase]||phase;
  $('ask').disabled=phase!=='ready'||!bridge;
  $('finish').disabled=phase!=='recording';
  $('connect').disabled=phase!=='closed';
  $('disconnect').disabled=phase==='closed';
}
$('connect').onclick=async()=>{
 if(connecting||transport||!$('key').value)return;
 connecting=true; const secret=$('key').value; $('key').value=''; update('Connecting…');
 try{transport=await RoboLiveVoiceTransport.connect(secret,p=>{if(bridge)bridge.status(p);else update(p);if(p==='closed'){transport=null;bridge=null;}});
 bridge=new NeuralLessonVoiceBridge($('lesson'),transport,update);update('ready');}
 catch{update('closed');$('status').textContent='Connection failed';}
 finally{connecting=false;}
};
$('ask').onclick=async()=>{if(bridge){update('starting');const active=bridge;const ok=await active.ask();if(!ok && bridge===active){await transport?.close();transport=null;bridge=null;update('closed');}}};
$('finish').onclick=async()=>{if(bridge){const active=bridge;const ok=await active.finish();if(!ok && bridge===active){await transport?.close();transport=null;bridge=null;update('closed');}}};
$('disconnect').onclick=async()=>{bridge?.status('closed');await transport?.close();transport=null;bridge=null;update('closed');};
window.addEventListener('pagehide',()=>transport?.close());
