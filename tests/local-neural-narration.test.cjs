const {test}=require('node:test');
const assert=require('node:assert/strict');
const load=()=>import('../labs/free-avatar/local-neural-narration.mjs');
const wait=()=>new Promise(r=>setTimeout(r,20));
const reply=()=>new Response(new Blob(['synthetic test fixture']),{headers:{'Content-Type':'audio/wav'}});
test('chunks preserve all prepared text and remain bounded',async()=>{
 const {splitNeuralText}=await load();const text='A lesson about 2.5 and fractions. '.repeat(20).trim();
 const chunks=splitNeuralText(text);assert.equal(chunks.join(' '),text);assert.ok(chunks.every(x=>x.length<=180));assert.throws(()=>splitNeuralText('a'.repeat(181)));
});
test('local status is opt-in and fails closed',async()=>{
 const {checkLocalNeural}=await load();assert.equal(await checkLocalNeural(async(path,options)=>{assert.equal(path,'/__robo_local_tts/status');assert.equal(options.credentials,'same-origin');return new Response('{"ready":true}') }),true);
 assert.equal(await checkLocalNeural(async()=>{throw Error()}),false);
});
test('interrupted decoded chunk resumes at saved offset without regeneration',async()=>{
 const {createNeuralNarration}=await load();const calls=[],plays=[];let playing=false,end,complete=0,buf={duration:3};
 const recorded={get active(){return playing},async decode(){return buf},async start(b,o,{onEnd}){plays.push(o);playing=true;end=()=>{playing=false;onEnd()};return true},pause(){playing=false;return {buffer:buf,offset:1.25}},stop(){playing=false}};
 const n=createNeuralNarration({recorded,fetcher:async(path,o)=>{assert.equal(path,'/__robo_local_tts/synthesize');calls.push(JSON.parse(o.body).text);return reply()}});
 n.start('This lesson explains the relationship between fractions and equal parts. '.repeat(5),{onEnd:()=>complete++});await wait();assert.equal(plays.length,1);
 const mark=n.pause();assert.equal(mark.resume.offset,1.25);n.resume(mark,{onEnd:()=>complete++});await wait();assert.deepEqual(plays,[0,1.25]);assert.equal(calls.length,1);
 while(n.active){end();await wait()} assert.equal(complete,1);assert.equal(calls.length,5);
});
test('cancelled generation cannot play a late response',async()=>{
 const {createNeuralNarration}=await load();let resolve,signal,played=0;
 const n=createNeuralNarration({recorded:{active:false,stop(){},async decode(){return {}},async start(){played++;return true}},fetcher:(_,o)=>{signal=o.signal;return new Promise(r=>resolve=r)}});
 n.start('Prepared lesson.');const mark=n.pause();assert.equal(mark.resume,null);assert.equal(signal.aborted,true);resolve(reply());await wait();assert.equal(played,0);
});
test('unavailable audio fails without cloud or automatic completion',async()=>{
 const {createNeuralNarration}=await load();let state,finished=false;const n=createNeuralNarration({recorded:{stop(){}},fetcher:async()=>new Response('unavailable',{status:503}),onState:s=>state=s.state});
 n.start('Prepared answer.',{onEnd:()=>finished=true});await wait();assert.equal(state,'error');assert.equal(n.active,false);assert.equal(finished,false);
});
