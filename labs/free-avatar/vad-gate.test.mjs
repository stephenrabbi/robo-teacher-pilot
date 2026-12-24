import {test} from 'node:test';import assert from 'node:assert/strict';
import {createVadGate} from './vad-gate.mjs';
test('short noise never becomes an interruption',()=>{
 const g=createVadGate();
 for(let i=0;i<7;i++)assert.equal(g.push(.99,i*32),null);
 assert.equal(g.push(.1,224),null);
});
test('sustained speech produces one event then silence rearms',()=>{
 const g=createVadGate();
 for(let i=0;i<7;i++)assert.equal(g.push(.99,i*32),null);
 assert.equal(g.push(.99,224),'start');
 for(let i=0;i<40;i++)assert.equal(g.push(.98,256+i*32),null);
 for(let i=0;i<9;i++)assert.equal(g.push(.1,1600+i*32),null);
 assert.equal(g.push(.1,1888),'end');
 for(let i=0;i<7;i++)assert.equal(g.push(.99,2200+i*32),null);
 assert.equal(g.push(.99,2424),'start');
});
test('invalid model results and reset cannot trigger stale candidate',()=>{
 const g=createVadGate();for(let i=0;i<7;i++)g.push(.99,i*32);
 assert.equal(g.push(NaN,300),null);g.reset();
 assert.equal(g.push(.99,500),null);
});
