import test from 'node:test';
import assert from 'node:assert/strict';
import {NeuralLessonPlayback} from '../classroom/neural_lesson_playback.mjs';
function mock() {
  return {currentSrc:'lesson.mp4', currentTime:4.25, duration:12, readyState:4, paused:false, ended:false,
    pause(){this.paused=true}, async play(){this.paused=false}};
}
test('interrupt and resume exact playback position', async()=>{
  const v=mock(), p=new NeuralLessonPlayback(v), token=p.interrupt();
  assert.equal(v.paused,true); v.currentTime=7;
  assert.equal(await p.resume(token),true); assert.equal(v.currentTime,4.25); assert.equal(v.paused,false);
});
test('duplicate interruption preserves original checkpoint',()=>{
  const v=mock(),p=new NeuralLessonPlayback(v),token=p.interrupt(); assert.equal(p.interrupt(),token);
});
test('stale checkpoint cannot resume a different lesson',async()=>{
  const v=mock(),p=new NeuralLessonPlayback(v),token=p.interrupt(); v.currentSrc='another.mp4';
  assert.equal(await p.resume(token),false); p.reset(); assert.equal(await p.resume(token),false);
});
test('paused learner remains paused',async()=>{
  const v=mock();v.paused=true;const p=new NeuralLessonPlayback(v),token=p.interrupt();
  assert.equal(await p.resume(token),true);assert.equal(v.paused,true);
});
test('explicit non-playing resume and browser refusal remain safe',async()=>{
  const v=mock(),p=new NeuralLessonPlayback(v);assert.equal(await p.resume(p.interrupt(),{play:false}),true);
  assert.equal(v.paused,true);v.paused=false;v.play=async()=>{throw Error('blocked')};
  assert.equal(await p.resume(p.interrupt()),false);assert.equal(v.paused,true);
});
