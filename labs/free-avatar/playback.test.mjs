import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPlayback} from './playback.mjs';

function fixture() {
  let finish, calls = 0, stops = 0, disposals = 0;
  const states = [];
  const p = createPlayback(s => states.push(s));
  const avatar = {
    speak: () => {calls++; return new Promise(r => finish = r);},
    stopSpeaking: () => {stops++;},
    dispose: () => {disposals++;}
  };
  p.setAvatar(avatar);
  return {p,states,avatar,finish:()=>finish(), counts:()=>[calls,stops,disposals]};
}
test('one playback owns audio; duplicate starts rejected', async () => {
  const f = fixture();
  const first=f.p.play({size:1});
  assert.equal(await f.p.play({size:1}), false);
  f.finish(); assert.equal(await first,true);
  assert.deepEqual(f.counts(),[1,0,0]);
  assert.equal(f.states.at(-1),'ready');
});
test('stop invalidates stale completion', async () => {
  const f = fixture();
  const first=f.p.play({size:1});
  f.p.stop(); f.finish(); assert.equal(await first,false);
  assert.deepEqual(f.counts(),[1,1,0]);
  assert.equal(f.states.at(-1),'ready');
});
test('reset disposes and prevents stale completion', async () => {
  const f=fixture();
  const work=f.p.play({size:1});
  f.p.reset(); f.finish(); assert.equal(await work,false);
  assert.equal(f.states.at(-1),'idle');
  assert.deepEqual(f.counts(),[1,0,1]);
});
test('oversized/missing files do not invoke SDK', async () => {
  const f=fixture();
  assert.equal(await f.p.play({size:5242881}),false);
  assert.equal(await f.p.play(null),false);
  assert.deepEqual(f.counts(),[0,0,0]);
});
test('decode failure is recoverable', async () => {
  const f=fixture();
  f.p.setAvatar({speak:async()=>{throw Error('decode')},dispose(){},stopSpeaking(){}});
  assert.equal(await f.p.play({size:1}),false);
  assert.equal(f.states.at(-1),'error');
});
