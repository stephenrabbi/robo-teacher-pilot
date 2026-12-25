// Uses the already-installed lab esbuild dependency; no production Node runtime.
import {build} from '../labs/free-avatar/node_modules/esbuild/lib/main.js';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const source=fileURLToPath(new URL('../labs/free-avatar/school-library-ui.mjs',import.meta.url));
const target=fileURLToPath(new URL('../labs/free-avatar/school-library.bundle.js',import.meta.url));
const result=await build({entryPoints:[source],bundle:true,write:false,minify:true,format:'esm',target:'es2020',platform:'browser',legalComments:'none'});
const bytes=result.outputFiles[0].contents;
if(process.argv.includes('--check')){
 if(!Buffer.from(bytes).equals(readFileSync(target)))throw Error('School library bundle is stale');
}else writeFileSync(target,bytes);
