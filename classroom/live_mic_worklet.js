import "./live_pcm.js";
class RoboLiveMic extends AudioWorkletProcessor {
  constructor(){
    super();
    this.convert=globalThis.RoboLivePcm.createResampler(sampleRate);
    this.frames=globalThis.RoboLivePcm.createPacketizer(bytes=>this.port.postMessage(bytes,[bytes.buffer]));
    this.finished=false;
    this.port.onmessage=event=>{if(event.data==="flush"){this.finished=true;this.frames.flush();this.port.postMessage("flushed");}};
  }
  process(inputs){
    const mono=inputs[0]?.[0];
    if(!this.finished&&mono?.length)this.frames.push(this.convert(mono));
    return true;
  }
}
registerProcessor("robo-live-mic",RoboLiveMic);
