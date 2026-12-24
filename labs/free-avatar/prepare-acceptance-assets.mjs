import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
const dest=resolve('public/acceptance-assets');
mkdirSync(dest,{recursive:true});
// Wrap existing approved classroom mono 24 kHz PCM in a WAV container; no new speech.
for(const name of ['simple-equations-intro','add-two-both-sides','simple-equations-check']){
 const data=gunzipSync(readFileSync(resolve('../../classroom_narration',name+'.pcm.gz')));
 const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+data.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(24000,24);h.writeUInt32LE(48000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);
 writeFileSync(resolve(dest,name+'.wav'),Buffer.concat([h,data]));
}
for(const file of ['robo-teacher-logo.png','ai-teacher-face.jpg'])copyFileSync(resolve('../../classroom/assets',file),resolve(dest,file));
