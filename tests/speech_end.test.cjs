const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createSpeechEnd}=require('../live_preview/speech-end.js');
function frame(amplitude){const a=new Uint8Array(640);const v=new DataView(a.buffer);for(let i=0;i<320;i++)v.setInt16(i*2,Math.round(amplitude*32767)*(i%2?1:-1),true);return a;}
test('silence never completes a question before speech',()=>{const d=createSpeechEnd();for(let i=0;i<100;i++)assert.equal(d.push(frame(.003)),false);});
test('sustained speech followed by silence completes exactly once',()=>{const d=createSpeechEnd();for(let i=0;i<20;i++)assert.equal(d.push(frame(.08)),false);for(let i=0;i<54;i++)assert.equal(d.push(frame(0)),false);assert.equal(d.push(frame(0)),true);assert.equal(d.push(frame(0)),false);});
test('short hesitation does not finish a question',()=>{const d=createSpeechEnd();for(let i=0;i<15;i++)d.push(frame(.08));for(let i=0;i<45;i++)assert.equal(d.push(frame(0)),false);d.push(frame(.08));for(let i=0;i<54;i++)assert.equal(d.push(frame(0)),false);assert.equal(d.push(frame(0)),true);});
test('brief noise and malformed frames do not trigger completion',()=>{const d=createSpeechEnd();for(let i=0;i<5;i++)d.push(frame(.2));assert.equal(d.push(new Uint8Array(3)),false);for(let i=0;i<100;i++)assert.equal(d.push(frame(0)),false);});
