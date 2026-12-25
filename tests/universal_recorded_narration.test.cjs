const {test}=require('node:test');const assert=require('node:assert/strict');
test('recorded narration uses one actual audio source, observes same PCM and restores saved offset',async()=>{
 const {createRecordedNarration}=await import('../labs/free-avatar/recorded-narration.mjs');
 const nodes=[],observations=[],resets=[];const buffer={duration:8};let answerEnded=0;
 const context={currentTime:1,destination:{},resume:async()=>{},close:async()=>{},decodeAudioData:async()=>buffer,createBufferSource(){const node={connections:0,connect(target){assert.equal(target,context.destination);this.connections++},disconnect(){this.disconnected=true},start(t,o){this.startAt=t;this.offset=o},stop(){this.stopped=true}};nodes.push(node);return node}};
 const player=createRecordedNarration({createContext:()=>context});player.setAvatar({observe:o=>observations.push(o),reset:o=>resets.push(o)});
 await assert.rejects(player.decode({size:0}),/5 MB/);
 assert.equal(await player.decode({size:100,arrayBuffer:async()=>new ArrayBuffer(10)}),buffer);
 await player.start(buffer);assert.equal(nodes[0].connections,1);assert.equal(observations[0].buffer,buffer);
 context.currentTime=3.06;const mark=player.pause();assert.equal(mark.offset,2);assert.equal(nodes[0].stopped,true);
 await player.start(buffer,0,{kind:'answer',onEnd:()=>answerEnded++});nodes[1].onended();assert.equal(answerEnded,1);
 await player.start(mark.buffer,mark.offset);assert.equal(nodes[2].offset,2);assert.equal(nodes[2].connections,1);
 const stale=nodes[2].onended;player.stop();stale();assert.equal(player.active,false);assert.ok(resets.length>0);player.dispose();
});
test('interruption trial requires headphones and AEC, releases mic before a candidate and rejects old events',async()=>{
 const {createInterruptionTrial}=await import('../labs/free-avatar/interrupt-trial.mjs');
 let openCalls=0,stops=0,callbacks,candidates=0,aec=false,teaching=true;
 const trial=createInterruptionTrial({open:async opts=>{callbacks=opts;openCalls++;return {echoCancellation:aec,stop(){stops++}}},onCandidate(){assert.equal(trial.active,false);candidates++}});
 assert.equal(await trial.start({headphonesConfirmed:false,isTeaching:()=>true}),false);assert.equal(openCalls,0);
 assert.equal(await trial.start({headphonesConfirmed:true,isTeaching:()=>true}),false);
 assert.equal(candidates,0);assert.ok(stops>0);
 aec=true;await trial.start({headphonesConfirmed:true,isTeaching:()=>teaching});const first=callbacks;
 teaching=false;callbacks.onEvent({event:'start'});assert.equal(candidates,0);
 teaching=true;callbacks.onEvent({event:'start'});assert.equal(candidates,1);assert.equal(trial.ready,false);
 await trial.start({headphonesConfirmed:true,isTeaching:()=>true});first.onEvent({event:'start'});assert.equal(candidates,1);
 trial.stop();callbacks.onEvent({event:'start'});assert.equal(candidates,1);
});
test('cancelling pending microphone startup releases a late detector',async()=>{
 const {createInterruptionTrial}=await import('../labs/free-avatar/interrupt-trial.mjs');let finish,stops=0;
 const trial=createInterruptionTrial({open:()=>new Promise(r=>finish=r),onCandidate:()=>assert.fail('stale candidate')});
 const pending=trial.start({headphonesConfirmed:true,isTeaching:()=>true});trial.stop();finish({echoCancellation:true,stop(){stops++}});
 assert.equal(await pending,false);assert.equal(stops,1);assert.equal(trial.active,false);
});
