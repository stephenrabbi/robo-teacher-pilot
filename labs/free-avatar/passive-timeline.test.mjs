import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPassiveTimeline} from './passive-timeline.mjs';
test('stale async results cannot revive an interrupted lesson',()=>{
 const t=createPassiveTimeline();t.reset(1);
 assert.equal(t.add(1,[{id:6,ms:110}],100,300,0),true);
 assert.ok(t.frame(150).length);t.reset(2);
 assert.equal(t.add(1,[{id:6,ms:160}],100,300,120),false);
 assert.deepEqual(t.frame(150),[]);
});
test('pause, playback gaps and completed audio remain neutral',()=>{
 const t=createPassiveTimeline();t.reset(1);
 t.add(1,[{id:6,ms:110}],100,200,0);t.add(1,[{id:18,ms:320}],300,400,0);
 assert.deepEqual(t.frame(150,false),[]);assert.deepEqual(t.frame(250),[]);
 assert.deepEqual(t.frame(401),[]);assert.ok(t.frame(150).length);assert.ok(t.frame(350).length);
});
test('adjacent chunks merge but do not keep mouth moving after end',()=>{
 const t=createPassiveTimeline();t.reset(1);
 t.add(1,[{id:6,ms:101}],100,200,0);t.add(1,[{id:8,ms:201}],200,300,0);
 assert.ok(t.frame(250).some(e=>e.id===6));assert.deepEqual(t.frame(300),[]);
});
test('late completed chunks and malformed visemes are rejected',()=>{
 const t=createPassiveTimeline();t.reset(1);
 assert.equal(t.add(1,[{id:1,ms:10}],0,20,21),false);
 t.add(1,[{id:999,ms:120},{id:8,ms:NaN},{id:6,ms:200}],100,300,50);
 assert.equal(t.frame(150).some(e=>e.id===999),false);
});
test('render frames reuse the same timeline until new inference or reset',()=>{
 const t=createPassiveTimeline();t.reset(1);t.add(1,[{id:6,ms:100}],100,2000,0);
 const first=t.frame(200);assert.equal(t.frame(500),first);
 t.add(1,[{id:8,ms:2100}],2000,3000,1600);
 const second=t.frame(1800);assert.notEqual(second,first);assert.ok(second.some(e=>e.id===6),'sustained viseme retained after trimming');
 t.reset(2);assert.deepEqual(t.frame(1800),[]);
});
test('incremental inference carries a viseme without duplicating it',()=>{
 const t=createPassiveTimeline();t.reset(3);
 const e={id:6,ms:101};t.add(3,[e],100,300,0);
 t.add(3,[e,{id:8,ms:310}],100,500,100);
 assert.equal(t.frame(350).filter(v=>v.id===6&&v.ms===101).length,1);
 assert.ok(t.frame(350).some(v=>v.id===8));assert.deepEqual(t.frame(500),[]);
});
