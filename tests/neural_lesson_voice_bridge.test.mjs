import test from 'node:test';
import assert from 'node:assert/strict';
import {NeuralLessonVoiceBridge} from '../classroom/neural_lesson_voice_bridge.mjs';
function setup(){
 const v={src:'lesson.mp4',currentTime:2.5,duration:10,readyState:4,paused:false,ended:false,pause(){this.paused=true},async play(){this.paused=false}};
 const transport={async start(){},async end(){}};
 return {v,transport,b:new NeuralLessonVoiceBridge(v,transport)};
}
test('video stays paused through recording, thinking and speech until ready',async()=>{
 const {v,b}=setup(); assert.equal(await b.ask(),true); assert.equal(v.paused,true);
 b.status('recording'); assert.equal(await b.finish(),true); b.status('speaking'); assert.equal(v.paused,true);
 v.currentTime=9; await b.status('ready'); assert.equal(v.currentTime,2.5);assert.equal(v.paused,false);
});
test('duplicate question rejected',async()=>{const {b}=setup();await b.ask();assert.equal(await b.ask(),false);});
test('disconnect never resumes lesson',async()=>{const {v,b}=setup();await b.ask();await b.status('closed');await b.status('ready');assert.equal(v.paused,true);});
test('microphone failure leaves video paused',async()=>{const {v,b,transport}=setup();transport.start=async()=>{throw Error('denied')};assert.equal(await b.ask(),false);assert.equal(v.paused,true);});
