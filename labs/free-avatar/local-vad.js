import captureUrl from './vad-capture.js?url';
// Explicit user-triggered mic capture only. Never stores, uploads or plays mic audio.
export async function openLocalVad({onEvent,onError,signal,base=new URL('./vad-assets/',document.baseURI).href}){
 let stopped=false,context=null,stream=null,capture=null,mic=null,pending=0,id=0,resetNeeded=false;
 const worker=new Worker(new URL('./vad-worker.js',import.meta.url),{type:'module'});
 const stop=()=>{
  if(stopped)return;stopped=true;worker.terminate();
  if(capture){capture.port.onmessage=null;capture.disconnect()}
  mic?.disconnect();stream?.getTracks().forEach(track=>track.stop());
  if(context)void context.close().catch(()=>{});
  document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',stop);signal?.removeEventListener('abort',stop);
 };
 const visibility=()=>{if(document.hidden)stop()};
 try{
  if(signal?.aborted||document.hidden)throw Error('VAD cancelled');
  document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',stop,{once:true});signal?.addEventListener('abort',stop,{once:true});
  const ready=new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>reject(Error('Local VAD did not initialise')),20000);
   worker.onmessage=({data})=>{
    if(data.type==='ready'){clearTimeout(timeout);resolve();return}
    if(data.type==='error'){clearTimeout(timeout);const error=Error(data.message);reject(error);onError?.(error);stop();return}
    if(data.type==='result'){
     pending=Math.max(0,pending-1);
     if(!stopped&&!resetNeeded&&performance.now()-data.time<700)onEvent?.(data);
    }
   };
   worker.onerror=()=>{clearTimeout(timeout);const error=Error('VAD worker failed');reject(error);onError?.(error);stop()};
   worker.postMessage({type:'init',base});
  });
  // Request permission while the explicit user action is still current.
  const granted=navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  const assigned=granted.then(s=>{if(stopped){s.getTracks().forEach(t=>t.stop());throw Error('VAD stopped')}stream=s});
  await Promise.all([ready,assigned]);
  if(stopped||document.hidden)throw Error('VAD stopped');
  context=new AudioContext({sampleRate:16000});
  if(context.sampleRate!==16000)throw Error('Device does not support the required 16 kHz input');
  await context.audioWorklet.addModule(captureUrl);await context.resume();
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
