const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const src=fs.readFileSync('classroom/app.js','utf8');
function setup(observer){
 const events=[],sources=[];
 const context={currentTime:10,state:'running',
   createBuffer(_ch,samples,rate){const channel=new Float32Array(samples);return {duration:samples/rate,sampleRate:rate,getChannelData:()=>channel}},
   createBufferSource(){const source={connect(){events.push('connect')},start(time,offset){events.push('start');this.time=time;this.offset=offset},addEventListener(){}};sources.push(source);return source}};
 const ctx={window:{RoboTeacherPcmPreview:observer},teacherSpeechRequest:7,teacherStreamComplete:false,teacherSpeechPaused:false,
   teacherAudioSources:new Set(),prepareTeacherAudio:async()=>context,ensureAvatarAnalyser:()=>({}),stopTeacherAudio(){},
   stopAudioKeepAlive(){},setTeacherSpeaking(){},readAnswerButton:{},Uint8Array,DataView};
 vm.createContext(ctx);
 vm.runInContext(src.slice(src.indexOf('function notifyTeacherPcmPreview('),src.indexOf('function stopTeacherAudio(')),ctx);
 vm.runInContext(src.slice(src.indexOf('async function playPcmStream('),src.indexOf('// Reuse only complete clips')),ctx);
 let reads=0;
 const response={body:{getReader:()=>({read:async()=>reads++?{done:true}:{done:false,value:new Uint8Array([0,0,255,127])}})}};
 return {ctx,events,sources,context,response};
}
test('actual teacher PCM path plays once and reports the identical scheduled buffer',async()=>{
 let observed;
 const h=setup({observe(detail){observed=detail;h.events.push('observe')}});
 await h.ctx.playPcmStream(h.response,7);
 assert.deepEqual(h.events,['connect','start','observe']);
 assert.equal(observed.buffer,h.sources[0].buffer);
 assert.equal(observed.context,h.context);
 assert.equal(observed.startAt,h.sources[0].time);
 assert.equal(observed.offset,0);
 assert.equal(observed.requestId,7);
});
test('broken or absent visual observer does not interfere with the teacher audio',async()=>{
 for(const observer of [undefined,{observe(){throw new Error('WebGL unavailable')}}]){
  const h=setup(observer);await h.ctx.playPcmStream(h.response,7);
  assert.deepEqual(h.events,['connect','start']);assert.equal(h.ctx.teacherStreamComplete,true);
 }
});
test('reset hook is installed after request invalidation and before source cancellation',()=>{
 const stop=src.slice(src.indexOf('function stopTeacherAudio('),src.indexOf('async function prepareTeacherAudio('));
 assert.ok(stop.indexOf('teacherSpeechRequest+=1')<stop.indexOf("notifyTeacherPcmPreview('reset'"));
 assert.ok(stop.indexOf("notifyTeacherPcmPreview('reset'")<stop.indexOf('teacherAudioSources.forEach'));
});
