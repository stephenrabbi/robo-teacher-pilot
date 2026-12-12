/* Local energy-based end-of-speech detection; no audio retention. */
(function(root){
"use strict";
function createSpeechEnd({threshold=0.018,minSpeechMs=240,silenceMs=1100}={}){
 let voiced=0,quiet=0,heard=false,done=false;
 return {push(pcm){
  if(done||!pcm||pcm.byteLength<2||pcm.byteLength%2)return false;
  const view=new DataView(pcm.buffer,pcm.byteOffset,pcm.byteLength);
  const samples=view.byteLength/2;
  let energy=0;
  for(let i=0;i<samples;i++){const x=view.getInt16(i*2,true)/32768;energy+=x*x;}
  const ms=samples/16;
  if(Math.sqrt(energy/samples)>=threshold){voiced+=ms;quiet=0;if(voiced>=minSpeechMs)heard=true;}
  else{if(!heard)voiced=0;else quiet+=ms;}
  if(heard&&quiet>=silenceMs){done=true;return true;}
  return false;
 }};
}
if(typeof module!=="undefined"&&module.exports)module.exports={createSpeechEnd};
else root.RoboSpeechEnd={createSpeechEnd};
})(typeof window!=="undefined"?window:globalThis);
