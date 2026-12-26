import {build} from 'vite';
import {readFile,copyFile,mkdir,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const expected='59892301a48e373121ff29ef512598b4e5ff7ebba1a461e05d490fb3c21b354b';
const model=await readFile('public/vad-assets/silero_vad.onnx');
if(createHash('sha256').update(model).digest('hex')!==expected)throw Error('Pinned local VAD model missing or modified');
await build({configFile:resolve('vite.school-avatar.config.mjs')});
const root='dist-school-avatar';
await mkdir(root+'/vad-assets',{recursive:true});
for(const name of ['silero_vad.onnx','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm','SILERO-LICENSE.txt','ONNX-RUNTIME-LICENSE.txt'])
 await copyFile('public/vad-assets/'+name,root+'/vad-assets/'+name);
await copyFile('public/THIRD-PARTY-NOTICES.txt',root+'/THIRD-PARTY-NOTICES.txt');
async function collect(dir,base=''){
 const result={};
 for(const item of await readdir(dir,{withFileTypes:true})){
  const path=base+item.name;
  if(item.isDirectory())Object.assign(result,await collect(dir+'/'+item.name,path+'/'));
  else if(item.isFile()){const data=await readFile(dir+'/'+item.name);result[path]={size:data.length,sha256:createHash('sha256').update(data).digest('hex')}}
 }
 return result;
}
const files=await collect(root);
await writeFile(root+'/asset-manifest.json',JSON.stringify({version:1,files},null,2)+'\n');
console.log('Optional school runtime built:',Object.keys(files).length,'files',Object.values(files).reduce((n,f)=>n+f.size,0),'bytes');
