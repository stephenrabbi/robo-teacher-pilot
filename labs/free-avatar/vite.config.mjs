import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({build:{rollupOptions:{
 input:{main:resolve('index.html'),passive:resolve('passive-preview.html'),classroomPreview:resolve('classroom-preview.ts')},
 preserveEntrySignatures:'strict',
 output:{entryFileNames:chunk=>chunk.name==='classroomPreview'?'classroom-preview.js':'assets/[name]-[hash].js'}
}}});
