/* Consumer supplies an authenticated transport. Microphone starts only on explicit action. */
(function(root){
  "use strict";
  async function startCapture(onPcm){
    if(typeof onPcm!=="function")throw new TypeError("PCM consumer required");
    const Context=root.AudioContext||root.webkitAudioContext;
    if(!Context||!navigator.mediaDevices?.getUserMedia)throw new Error("Microphone unavailable");
    const context=new Context();
    let stream,source,node,closed=false;
    const stop=async()=>{
      if(closed)return;
      closed=true;
      if(node){node.port.onmessage=null;node.disconnect();}
      if(source)source.disconnect();
      stream?.getTracks().forEach(track=>track.stop());
      await context.close().catch(()=>{});
    };
    try {
      await context.resume();
      await context.audioWorklet.addModule("/live-preview-assets/live_mic_worklet.js");
      stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false});
      source=context.createMediaStreamSource(stream);
      node=new AudioWorkletNode(context,"robo-live-mic",{numberOfInputs:1,numberOfOutputs:0});
      node.port.onmessage=event=>{if(!closed&&event.data instanceof Uint8Array)onPcm(event.data);};
      source.connect(node);
      return {stop,sampleRate:16000};
    }catch(error){await stop();throw error;}
  }
  root.RoboLiveMicCapture={startCapture};
})(window);
