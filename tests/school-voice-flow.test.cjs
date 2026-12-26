const {test}=require('node:test');const assert=require('node:assert/strict');
async function fixture(){
 const {createSchoolVoiceFlow}=await import('../labs/free-avatar/school-voice-flow.mjs');
 const {createLocalNarration}=await import('../classroom/local-narration.mjs');
 const {createQuestionCapture}=await import('../labs/free-avatar/local-recognition.mjs');
 const {openSchoolLesson,levels,subjects,schoolEntries}=await import('../labs/free-avatar/school-library-model.mjs');
 const entry=schoolEntries(levels[0],subjects(levels[0])[0].id,'')[0];
 const {session}=openSchoolLesson(entry.lesson.id);
 const played=[],instances=[];let visible=true,owner=null,resumes=0,questions=0,voice='ng',flow;
 const synth={getVoices:()=>[{voiceURI:'ng',localService:true,lang:'en-NG'}],speak:u=>played.push(u),cancel(){}};
 class U{constructor(text){this.text=text}}
 class R{static async available(options){assert.equal(options.processLocally,true);return 'available'}processLocally=false; constructor(){instances.push(this)}start(){assert.equal(this.processLocally,true)}abort(){}}
 const narration=createLocalNarration({synth,Utterance:U});
 const capture=createQuestionCapture({getRecognition:()=>R,onStatus(){},onText(){},onBusy(){}});
 flow=createSchoolVoiceFlow({narration,capture,getVoice:()=>voice,readStep:()=>session.view().step.explanation,submitQuestion:text=>{questions++;const a=session.ask(owner,text);if(a)flow.answer(a.text,{autoResume:true,supported:a.kind!=='unsupported'})},resumeLesson:()=>{if(!session.resume(owner))return false;resumes++;return true},isVisible:()=>visible});
 const interrupt=()=>{flow.interrupt();owner=session.interrupt()};
 const wait=()=>new Promise(r=>setImmediate(r));
 const speak=async text=>{flow.listen('en-NG');await wait();instances.at(-1).onresult({results:[Object.assign([{transcript:text}],{isFinal:true})]});await wait()};
 return {flow,narration,capture,session,played,instances,interrupt,speak,wait,get resumes(){return resumes},get questions(){return questions},hide(){visible=false},noVoice(){voice=''}};
}
test('spoken question releases microphone then speaks answer and restores original board and narration',async()=>{
 const f=await fixture();try{const before=f.session.view();assert.equal(f.flow.read(),true);f.interrupt();assert.equal(f.session.view().phase,'interrupted');await f.speak('Explain this step');
 assert.equal(f.questions,1);assert.equal(f.capture.busy,false);assert.equal(f.narration.kind,'answer');
 for(let i=0;i<30&&f.narration.kind==='answer';i++)f.played.at(-1).onend();
 assert.equal(f.resumes,1);assert.equal(f.session.view().step.board,before.step.board);assert.equal(f.session.view().position,before.position);assert.equal(f.narration.kind,'lesson');
 }finally{f.flow.dispose()}
});
test('unsupported spoken questions stay paused, no guess or automatic resumption',async()=>{
 const f=await fixture();try{f.interrupt();await f.speak('What is the weather on Mars?');assert.equal(f.questions,1);assert.equal(f.played.length,0);assert.equal(f.resumes,0);assert.equal(f.session.view().phase,'interrupted');assert.equal(f.flow.resume(),true)}finally{f.flow.dispose()}
});
test('reset or hidden tab cancels stale capture and answer completion',async()=>{
 const f=await fixture();try{f.interrupt();f.flow.listen('en-NG');await f.wait();const stale=f.instances.at(-1).onresult;f.flow.reset();f.session.reset();stale({results:[Object.assign([{transcript:'Explain this step'}],{isFinal:true})]});await f.wait();assert.equal(f.questions,0);f.interrupt();await f.speak('Explain this step');const late=f.played.at(-1).onend;f.hide();f.flow.stop();late();assert.equal(f.resumes,0)}finally{f.flow.dispose()}
});
test('no local voice means manual text fallback; no automatic resumption',async()=>{
 const f=await fixture();try{f.noVoice();assert.equal(f.flow.read(),false);f.interrupt();await f.speak('Explain this step');assert.equal(f.played.length,0);assert.equal(f.resumes,0);assert.equal(f.flow.resume(),true)}finally{f.flow.dispose()}
});
