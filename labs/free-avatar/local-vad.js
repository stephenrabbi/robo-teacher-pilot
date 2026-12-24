import captureUrl from './vad-capture.js?url';
// Explicit user-triggered mic capture only. Never stores, uploads or plays mic audio.
export async function openLocalVad({onEvent,onError,onStop,signal,base=new URL('./vad-assets/',document.baseURI).href}){
 let stopped=false,context=null,stream=null,capture=null,mic=null,pending=0,id=0,resetNeeded=false,initTimer=null;
 let cancelStartup;
 const cancelled=new Promise((_,reject)=>{cancelStartup=reject});
 // Stop may run before the permission promise settles; keep cleanup immediate.
 void cancelled.catch(()=>{});
 const worker=new Worker(new URL('./vad-worker.js',import.meta.url),{type:'module'});
 const stop=()=>{
  if(stopped)return;stopped=true;clearTimeout(initTimer);cancelStartup(Error("VAD stopped"));worker.terminate();
  if(capture){capture.port.onmessage=null;capture.disconnect()}
  mic?.disconnect();stream?.getTracks().forEach(track=>{track.removeEventListener("ended",ended);track.stop()});
  if(context)void context.close().catch(()=>{});
  document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',stop);signal?.removeEventListener('abort',stop);
  try{onStop?.()}catch(_error){}
 };
 const visibility=()=>{if(document.hidden)stop()};
 const ended=()=>{stop();try{onError?.(Error('Microphone ended'))}catch(_error){}};
 try{
  if(signal?.aborted||document.hidden)throw Error('VAD cancelled');
  document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',stop,{once:true});signal?.addEventListener('abort',stop,{once:true});
  const ready=new Promise((resolve,reject)=>{
   initTimer=setTimeout(()=>reject(Error('Local VAD did not initialise')),20000);
   worker.onmessage=({data})=>{
    if(data.type==='ready'){clearTimeout(initTimer);resolve();return}
    if(data.type==='error'){clearTimeout(initTimer);const error=Error(data.message);reject(error);stop();try{onError?.(error)}catch(_error){};return}
    if(data.type==='result'){
     pending=Math.max(0,pending-1);
     if(!stopped&&!resetNeeded&&performance.now()-data.time<700)try{onEvent?.(data)}catch(_error){}
    }
   };
   worker.onerror=()=>{clearTimeout(initTimer);const error=Error('VAD worker failed');reject(error);stop();try{onError?.(error)}catch(_error){}};
   worker.postMessage({type:'init',base});
  });
  // Request permission while the explicit user action is still current.
  const granted=navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  const assigned=granted.then(s=>{if(stopped){s.getTracks().forEach(t=>t.stop());throw Error('VAD stopped')}stream=s;s.getAudioTracks().forEach(t=>t.addEventListener("ended",ended,{once:true}))});
  await Promise.race([Promise.all([ready,assigned]),cancelled]);
  if(stopped||document.hidden)throw Error('VAD stopped');
  context=new AudioContext({sampleRate:16000});
  if(context.sampleRate!==16000)throw Error('Device does not support the required 16 kHz input');
  await Promise.race([context.audioWorklet.addModule(captureUrl),cancelled]);await Promise.race([context.resume(),cancelled]);
  if(stopped)throw Error('VAD stopped');
  mic=context.createMediaStreamSource(stream);
  capture=new AudioWorkletNode(context,'robo-vad-capture',{numberOfOutputs:0,channelCount:1,channelCountMode:'explicit'});
  capture.port.onmessage=({data})=>{
   if(stopped)return;
   if(pending>=6){resetNeeded=true;return}
   if(resetNeeded){
    if(pending)return;
    worker.postMessage({type:'reset'});resetNeeded=false;
   }
   pending++;worker.postMessage({type:'frame',samples:data,time:performance.now(),id:++id},[data.buffer]);
  };
  mic.connect(capture);
  return {stop,get stopped(){return stopped},echoCancellation:stream.getAudioTracks()[0]?.getSettings().echoCancellation===true};
 }catch(error){stop();throw error}
}
