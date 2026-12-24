import {readFile,copyFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const root=resolve(process.argv[2]||'../../../upstream-source/snakers4-silero-vad');
const model=resolve(root,'src/silero_vad/data/silero_vad_16k_op15.onnx');
const bytes=await readFile(model);
const sha=createHash('sha256').update(bytes).digest('hex');
if(sha!=='59892301a48e373121ff29ef512598b4e5ff7ebba1a461e05d490fb3c21b354b')throw Error('Unexpected Silero model checksum');
await mkdir('public/vad-assets',{recursive:true});
await copyFile(model,'public/vad-assets/silero_vad.onnx');
await copyFile(resolve(root,'LICENSE'),'public/vad-assets/SILERO-LICENSE.txt');
for(const name of ['ort-wasm-simd-threaded.wasm','ort-wasm-simd-threaded.mjs'])
 await copyFile('node_modules/onnxruntime-web/dist/'+name,'public/vad-assets/'+name);
await copyFile('vendor/onnxruntime/LICENSE','public/vad-assets/ONNX-RUNTIME-LICENSE.txt');
console.log('Pinned local Silero and ONNX WASM assets prepared');
