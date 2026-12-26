import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({
 base:'./', publicDir:false,
 resolve:{conditions:['onnxruntime-web-use-extern-wasm','module','browser','development|production']},
 build:{outDir:'dist-school-avatar',emptyOutDir:true,assetsInlineLimit:0,
 rollupOptions:{input:resolve('school-avatar-runtime.mjs'),preserveEntrySignatures:'strict',
 output:{entryFileNames:'school-avatar.js',chunkFileNames:'assets/[name]-[hash].js',assetFileNames:'assets/[name]-[hash][extname]'}}}
});
