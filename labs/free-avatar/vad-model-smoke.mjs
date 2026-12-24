import * as ort from 'onnxruntime-web/wasm';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createSileroEngine} from './silero-engine.mjs';
const root=resolve(process.argv[2]||'../../../upstream-source/snakers4-silero-vad');
ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
const model=await readFile('public/vad-assets/silero_vad.onnx');
const session=await ort.InferenceSession.create(new Uint8Array(model),{executionProviders:['wasm']});
const engine=createSileroEngine(ort,session);
let maxSilence=0;
for(let i=0;i<31;i++)maxSilence=Math.max(maxSilence,await engine.frame(new Float32Array(512)));
assert.ok(maxSilence<.5,'Silence should not trigger');
engine.reset();
const wav=await readFile(resolve(root,'tests/data/test.wav'));
let at=12,pcm=null;
while(at+8<=wav.length){const id=wav.toString('ascii',at,at+4),size=wav.readUInt32LE(at+4);if(id==='data'){pcm=wav.subarray(at+8,at+8+size);break}at+=8+size+(size%2)}
assert.ok(pcm);
let maxSpeech=0,frames=0;
for(let i=0;i+1024<=pcm.length;i+=1024){
 const samples=new Float32Array(512);for(let j=0;j<512;j++)samples[j]=pcm.readInt16LE(i+j*2)/32768;
 maxSpeech=Math.max(maxSpeech,await engine.frame(samples));frames++;
}
assert.ok(maxSpeech>.85,'Speech should be detected');
console.log('WASM speech smoke:',{maxSilence,maxSpeech,frames});
await session.release();
