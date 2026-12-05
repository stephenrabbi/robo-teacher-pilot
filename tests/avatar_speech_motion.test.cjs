const test=require('node:test');
const assert=require('node:assert/strict');
const {speechMotion}=require('../classroom/teacher_presence.js');
const silence=new Uint8Array(256).fill(128);
const speech=new Uint8Array(256).map((_,i)=>i%2?170:86);
test('silence and quiet noise keep the mouth closed',()=>{
 assert.equal(speechMotion(silence),0);
 assert.equal(speechMotion(new Uint8Array(256).fill(129)),0);
});
test('speech opens the mouth smoothly and silence closes it',()=>{
 let state=0;
 for(let i=0;i<12;i++)state=speechMotion(speech,state,16);
 assert.ok(state>.9&&state<=1);
 for(let i=0;i<40;i++)state=speechMotion(silence,state,16);
 assert.equal(state,0);
});
test('same elapsed time produces equivalent motion on different refresh rates',()=>{
 let a=0,b=0;
 for(let i=0;i<10;i++)a=speechMotion(speech,a,16);
 for(let i=0;i<20;i++)b=speechMotion(speech,b,8);
 assert.ok(Math.abs(a-b)<1e-9);
});
const {fallbackMouthCue}=require('../classroom/teacher_presence.js');
test('unscripted speech uses existing closed, rounded and open poses',()=>{
 assert.equal(fallbackMouthCue(0),'X');
 assert.equal(fallbackMouthCue(.3),'F');
 assert.equal(fallbackMouthCue(.8),'C');
 assert.equal(fallbackMouthCue(NaN),'X');
});
test('mouth pose hysteresis prevents threshold flicker and closes on silence',()=>{
 assert.equal(fallbackMouthCue(.19,'X'),'X');
 assert.equal(fallbackMouthCue(.19,'F'),'F');
 assert.equal(fallbackMouthCue(.5,'C'),'C');
 assert.equal(fallbackMouthCue(.5,'F'),'F');
 assert.equal(fallbackMouthCue(.03,'C'),'X');
});
