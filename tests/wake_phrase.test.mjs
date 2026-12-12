import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isWakePhrase,createWakeListener} from '../live_preview/wake-phrase.mjs';
test('recognises only explicit wake phrases',()=>{
 for(const x of ['Excuse me, teacher!','Hello Robo-Teacher','Hey Robo Teacher'])assert.equal(isWakePhrase(x),true);
 for(const x of ['teacher','excuse me teacher please explain','the teacher says excuse me teacher','hello','',null])assert.equal(isWakePhrase(x),false);
});
test('wake listening requires explicit opt-in, stops during a question and ignores stale results',()=>{
 let ready=true,wakes=0;const instances=[];
 class Recognition{constructor(){instances.push(this);}start(){this.started=true;}abort(){this.aborted=true;}}
 const w=createWakeListener({Recognition,canListen:()=>ready,onWake:()=>wakes++});
 const result={resultIndex:0,results:[Object.assign([{transcript:'Excuse me teacher'}],{isFinal:true})]};
 w.sync();assert.equal(instances.length,0);
 w.enable();assert.equal(instances.length,1);assert.equal(instances[0].lang,'en-NG');
 const old=instances[0];old.onresult(result);assert.equal(wakes,1);assert.equal(old.aborted,true);old.onresult(result);assert.equal(wakes,1);
 ready=false;w.sync();ready=true;w.sync();assert.equal(instances.length,2);
 w.disable();instances[1].onresult(result);assert.equal(wakes,1);
 w.sync();assert.equal(instances.length,2);
});
test('recognition errors fail closed',()=>{
 let wakes=0;let instance;
 class Recognition{constructor(){instance=this;}start(){}abort(){}}
 const w=createWakeListener({Recognition,canListen:()=>true,onWake:()=>wakes++});
 w.enable();const old=instance;old.onerror({error:'not-allowed'});w.sync();assert.equal(instance,old);assert.equal(wakes,0);
});

test('silence and recognition end restart within the opt-in window',()=>{
 let ready=true,wakes=0,task=null;const instances=[];
 class Recognition{constructor(){instances.push(this);}start(){}abort(){}}
 const w=createWakeListener({Recognition,canListen:()=>ready,onWake:()=>wakes++,schedule:fn=>{task=fn;return 1;},cancel:()=>{task=null;}});
 w.enable();assert.equal(instances[0].continuous,true);assert.equal(instances[0].interimResults,true);
 instances[0].onerror({error:'no-speech'});assert.equal(typeof task,'function');task();assert.equal(instances.length,2);
 instances[1].onend();assert.equal(typeof task,'function');task();assert.equal(instances.length,3);
 const result={resultIndex:0,results:[Object.assign([{transcript:'unrelated speech'}],{isFinal:true})]};
 instances[2].onresult(result);assert.equal(wakes,0);
 instances[2].onresult({resultIndex:0,results:[Object.assign([{transcript:'excuse me teacher'}],{isFinal:false})]});assert.equal(wakes,1);
 w.disable();
});
test('disabling cancels a scheduled recognition restart',()=>{
 let task=null,starts=0;
 class Recognition{constructor(){this.constructor.last=this;}start(){starts++;}abort(){}}
 const w=createWakeListener({Recognition,canListen:()=>true,onWake:()=>{},schedule:fn=>{task=fn;return 1;},cancel:()=>{task=null;}});
 w.enable();Recognition.last.onend();assert.equal(typeof task,'function');w.disable();assert.equal(task,null);assert.equal(starts,1);
});
