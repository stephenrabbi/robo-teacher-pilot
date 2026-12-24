import {createPassiveAvatar} from './passive-avatar';
const $=(id:string)=>document.getElementById(id)!;
const button=(id:string)=>$(id) as HTMLButtonElement;
const file=$('clip') as HTMLInputElement;
let avatar:Awaited<ReturnType<typeof createPassiveAvatar>>|null=null;
let context:AudioContext|null=null, source:AudioBufferSourceNode|null=null;
let generation=0,busy=false,paused=false;
function status(text:string){$('status').textContent=text}
function controls(){
  button('load').disabled=busy||!!avatar;
  button('play').disabled=busy||!avatar||!!source||!file.files?.[0];
  button('pause').disabled=!source||paused;
  button('resume').disabled=!source||!paused;
  button('stop').disabled=!source&&!busy;
}
file.addEventListener('change',controls);
button('load').onclick=async()=>{
  if(busy||avatar)return;
  const token=++generation;busy=true;controls();status('Loading local avatar and model…');
  try{
    const panel=$('avatar');
    const loaded=await createPassiveAvatar(panel,({mode,mouthActivity,renderedActivity})=>{
      const value=String(Math.round(mouthActivity*100));
      if(panel.dataset.mouthActivity!==value)panel.dataset.mouthActivity=value;
      if(panel.dataset.avatarMode!==mode)panel.dataset.avatarMode=mode;
      const rendered=String(Math.round(renderedActivity*100));
      if(panel.dataset.renderedActivity!==rendered)panel.dataset.renderedActivity=rendered;
    });
    if(token!==generation){loaded.dispose();return}
    avatar=loaded;status('Ready. Choose a recording.');
  }catch{if(token===generation)status('Local avatar unavailable; check WebGL support.')}
  finally{if(token===generation){busy=false;controls()}}
};
function stop(){
  ++generation;const active=source;source=null;busy=false;paused=false;
  avatar?.reset({requestId:generation});
  if(active){try{active.stop()}catch{}active.disconnect();}
  if(context?.state==='suspended')void context.resume().catch(()=>{});
  status('Stopped. No queued audio remains.');controls();
}
button('play').onclick=async()=>{
  if(busy||source||!avatar)return;
  const selected=file.files?.[0];
  if(!selected||selected.size>5*1024*1024){status('Choose a recording up to 5 MB.');return}
  const token=++generation;busy=true;controls();
  try{
    context??=new AudioContext({sampleRate:24000});
    await context.resume();
    const buffer=await context.decodeAudioData(await selected.arrayBuffer());
    if(token!==generation)return;
    if(buffer.duration>12)throw Error('too long');
    const startAt=context.currentTime+.06;
    const owned=context.createBufferSource();owned.buffer=buffer;
    owned.connect(context.destination); // This is the only audio-output connection.
    source=owned;paused=false;
    owned.addEventListener('ended',()=>{if(token===generation){source=null;avatar?.reset({requestId:++generation});status('Recording ended.');controls();}owned.disconnect();},{once:true});
    owned.start(startAt);
    avatar.observe({context,buffer,startAt,offset:0,requestId:token});
    status('Playing once through the teacher audio channel.');
  }catch{if(token===generation){source=null;status('Could not play the recording; use a supported file up to 12 seconds.')}}
  finally{if(token===generation){busy=false;controls()}}
};
button('pause').onclick=async()=>{const token=generation;try{await context?.suspend();if(token===generation&&source){paused=true;status('Paused.');controls()}}catch{status('Pause unavailable.')}};
button('resume').onclick=async()=>{const token=generation;try{await context?.resume();if(token===generation&&source){paused=false;status('Continuing.');controls()}}catch{status('Continue unavailable.')}};
button('stop').onclick=stop;
window.addEventListener('pagehide',()=>{stop();avatar?.dispose();void context?.close()});
controls();
