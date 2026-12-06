/* Explicit opt-in capture. PCM16LE, 16 kHz, mono; no storage or network here. */
(function(root){
  "use strict";
  function createResampler(inputRate, outputRate=16000) {
    if (!Number.isFinite(inputRate)||!Number.isFinite(outputRate)||inputRate<outputRate||outputRate<=0) throw new Error("Unsupported sample rate");
    const ratio=inputRate/outputRate;
    let weight=0,sum=0;
    return function convert(samples) {
      const out=[];
      for(const value of samples) {
        let remaining=1;
        const sample=Number.isFinite(value)?Math.max(-1,Math.min(1,value)):0;
        while(remaining>1e-9) {
          const part=Math.min(remaining,ratio-weight);
          sum+=sample*part;weight+=part;remaining-=part;
          if(weight>=ratio-1e-9) {
            const x=Math.max(-1,Math.min(1,sum/weight));
            out.push(Math.round(x<0?x*32768:x*32767));
            weight=0;sum=0;
          }
        }
      }
      const bytes=new Uint8Array(out.length*2);
      const view=new DataView(bytes.buffer);
      out.forEach((v,i)=>view.setInt16(i*2,v,true));
      return bytes;
    };
  }
  function createPacketizer(emit, packetBytes=1280) {
    if(!Number.isInteger(packetBytes)||packetBytes<2||packetBytes%2)throw new Error("Invalid PCM packet size");
    let pending=new Uint8Array(packetBytes),used=0;
    return {
      push(bytes){
        for(let offset=0;offset<bytes.length;){
          const take=Math.min(packetBytes-used,bytes.length-offset);
          pending.set(bytes.subarray(offset,offset+take),used);
          used+=take;offset+=take;
          if(used===packetBytes){emit(pending);pending=new Uint8Array(packetBytes);used=0;}
        }
      },
      flush(){if(used){emit(pending.slice(0,used));pending=new Uint8Array(packetBytes);used=0;}},
      reset(){used=0;pending=new Uint8Array(packetBytes);}
    };
  }
  const api={createResampler,createPacketizer};
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.RoboLivePcm=api;
})(typeof window==="undefined"?globalThis:window);
