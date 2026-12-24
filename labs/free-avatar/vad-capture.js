// Captures only explicitly granted microphone frames; never connects mic to speakers.
class VadCapture extends AudioWorkletProcessor {
 constructor(){super();this.buffer=new Float32Array(512);this.index=0}
 process(inputs){
  const samples=inputs[0]?.[0];
  if(!samples)return true;
  for(const sample of samples){
   this.buffer[this.index++]=sample;
   if(this.index===512){
    this.port.postMessage(this.buffer,[this.buffer.buffer]);
    this.buffer=new Float32Array(512);this.index=0;
   }
  }
  return true;
 }
}
registerProcessor('robo-vad-capture',VadCapture);
