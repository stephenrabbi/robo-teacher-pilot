import {openLocalVad} from './local-vad';
const $=id=>document.getElementById(id);
let detector=null,loading=false,epoch=0,controller=null;
function buttons(){$('start').disabled=loading||!!detector;$('stop').disabled=!detector&&!loading;}
function stop(){++epoch;controller?.abort();controller=null;detector?.stop();detector=null;loading=false;$('status').textContent='Microphone is off.';$('meter').textContent='Speech probability: —';buttons()}
$('start').onclick=async()=>{
 if(loading||detector)return;loading=true;const token=++epoch;controller=new AbortController();buttons();$('status').textContent='Loading local model and requesting microphone…';
 try{
  const d=await openLocalVad({signal:controller.signal,onEvent:({probability,event})=>{
   if(token!==epoch)return;$('meter').textContent='Speech probability: '+Math.round(probability*100)+'%';
   if(event==='start')$('status').textContent='Sustained speech detected';
   if(event==='end')$('status').textContent='Listening for speech';
  },onError:()=>{if(token===epoch){stop();$('status').textContent='Local detector unavailable.'}}});
  if(token!==epoch){d.stop();return}detector=d;$('status').textContent='Listening for speech';
 }catch{if(token===epoch)$('status').textContent='Unable to start. Check permission and local model assets.'}
 finally{if(token===epoch){loading=false;buttons()}}
};
$('stop').onclick=stop;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});window.addEventListener('pagehide',stop);
