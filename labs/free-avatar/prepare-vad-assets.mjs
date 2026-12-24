import {readFile,copyFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const root=resolve(process.argv[2]||'../../../upstream-source/snakers4-silero-vad');
const model=resolve(root,'src/silero_vad/data/silero_vad.onnx');
const bytes=await readFile(model);
const sha=createHash('sha256').update(bytes).digest('hex');
if(sha!=='f6f4407b41e05e277e7f5cfd9b9ae957b1dfe763c6076a934734c0b448e09b31')throw Error('Unexpected Silero model checksum');
await mkdir('public/vad-assets',{recursive:true});
await copyFile(model,'public/vad-assets/silero_vad.onnx');
await copyFile(resolve(root,'LICENSE'),'public/vad-assets/SILERO-LICENSE.txt');
for(const name of ['ort-wasm-simd-threaded.wasm','ort-wasm-simd-threaded.mjs'])
 await copyFile('node_modules/onnxruntime-web/dist/'+name,'public/vad-assets/'+name);
await copyFile('vendor/onnxruntime/LICENSE','public/vad-assets/ONNX-RUNTIME-LICENSE.txt');
console.log('Pinned local Silero and ONNX WASM assets prepared');
