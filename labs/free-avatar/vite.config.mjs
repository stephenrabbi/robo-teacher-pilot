import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({resolve:{conditions:["onnxruntime-web-use-extern-wasm","module","browser","development|production"]},build:{assetsInlineLimit:0,rollupOptions:{
 input:{assessment:resolve('assessment.html'),curriculum:resolve('curriculum.html'),universal:resolve('universal.html'),acceptance:resolve('acceptance.html'),main:resolve('index.html'),passive:resolve('passive-preview.html'),vad:resolve('vad-preview.html'),classroomPreview:resolve('classroom-preview.ts'),classroomVad:resolve('classroom-vad-preview.js')},
 preserveEntrySignatures:'strict',
 output:{entryFileNames:chunk=>chunk.name==='classroomPreview'?'classroom-preview.js':chunk.name==='classroomVad'?'classroom-vad-preview.js':'assets/[name]-[hash].js'}
}}});
