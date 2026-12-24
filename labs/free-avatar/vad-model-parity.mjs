// Reproduce compact-model selection without a cloud call.
import * as ort from 'onnxruntime-web/wasm';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createSileroEngine} from './silero-engine.mjs';
const root=resolve(process.argv[2]||'../../../upstream-source/snakers4-silero-vad');
ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
const sessions=await Promise.all(['silero_vad.onnx','silero_vad_16k_op15.onnx'].map(async name=>
 ort.InferenceSession.create(new Uint8Array(await readFile(resolve(root,'src/silero_vad/data',name))),{executionProviders:['wasm']})));
try {
 const engines=sessions.map(session=>createSileroEngine(ort,session));
 const wav=await readFile(resolve(root,'tests/data/test.wav'));
 let at=12,pcm=null;
 while(at+8<=wav.length){
  const n=wav.readUInt32LE(at+4),id=wav.toString('ascii',at,at+4);
  if(id==='data'){pcm=wav.subarray(at+8,at+8+n);break}
  at+=8+n+(n%2);
 }
 assert.ok(pcm);
 let maxDiff=0,decisionDiff=0,frames=0;
 for(let i=0;i+1024<=pcm.length;i+=1024){
  const samples=new Float32Array(512);
  for(let j=0;j<512;j++)samples[j]=pcm.readInt16LE(i+j*2)/32768;
  const [a,b]=await Promise.all(engines.map(e=>e.frame(samples)));
  maxDiff=Math.max(maxDiff,Math.abs(a-b));
  if((a>=.85)!==(b>=.85)||(a<=.35)!==(b<=.35))decisionDiff++;
  frames++;
 }
 assert.equal(frames,1875);assert.ok(maxDiff<=1e-6);assert.equal(decisionDiff,0);
 console.log('Compact model parity:',{frames,maxDiff,decisionDiff});
}finally{for(const s of sessions)await s.release()}
