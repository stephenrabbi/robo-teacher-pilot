import * as ort from 'onnxruntime-web/wasm';
import {createSileroEngine} from './silero-engine.mjs';
import {createVadGate} from './vad-gate.mjs';
let engine=null,gate=createVadGate(),chain=Promise.resolve();
self.onmessage=({data})=>{
 chain=chain.then(async()=>{
  if(data.type==='init'){
   ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
   ort.env.wasm.wasmPaths=data.base;
   const session=await ort.InferenceSession.create(new URL('silero_vad.onnx',data.base).href,{executionProviders:['wasm']});
   engine=createSileroEngine(ort,session);gate.reset();self.postMessage({type:'ready'});return;
  }
  if(data.type==='reset'){engine?.reset();gate.reset();return}
  if(!engine)return;
  const probability=await engine.frame(data.samples);
  const event=gate.push(probability,data.time);
  self.postMessage({type:'result',probability,event,time:data.time,id:data.id});
 }).catch(error=>self.postMessage({type:'error',message:String(error?.message||error).slice(0,160)}));
};
