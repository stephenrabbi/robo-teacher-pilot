const {test}=require('node:test');const assert=require('node:assert/strict');
const load=()=>import('../classroom/lesson-conversation.mjs');
const samples=()=>import('../labs/free-avatar/lesson-samples.mjs');
test('all school levels and adult sample use one engine and restore the precise step',async()=>{
 const {createLessonConversation}=await load(),{lessons}=await samples();
 assert.equal(lessons.length,8);
 assert.deepEqual(new Set(lessons.filter(l=>l.product==='school').map(l=>l.level)),new Set(['JSS1','JSS2','JSS3','SS1','SS2','SS3']));
 for(const lesson of lessons){
  const session=createLessonConversation(lesson);session.next();const original=session.view();const owner=session.interrupt();
  assert.equal(session.next().position,original.position);
  assert.equal(session.ask(owner,'Explain this step').text,original.step.explanation);
  assert.equal(session.ask(owner,'Give me an example').text,original.step.example);
  assert.equal(session.ask(owner,'Summarise the lesson').text,lesson.summary);
  assert.equal(session.ask(owner,'Unrelated invented question').kind,'unsupported');
  assert.deepEqual(session.resume(owner).step,original.step);assert.equal(session.resume(owner),null);
 }
});
test('content is extensible through validated lesson descriptors without changing engine',async()=>{
 const {prepareLesson,createLessonConversation}=await load();
 const raw={id:'new-chemistry',product:'school',level:'SS2',subject:'Chemistry',topic:'Elements',steps:[{title:'Definition',board:'Element',explanation:'A substance containing atoms of one element.',example:'Iron.'}],summary:'An element is defined by proton number.',questions:[{aliases:['what is iron'],board:'Fe',text:'Iron is a chemical element.'}]};
 const lesson=prepareLesson(raw);raw.steps[0].board='Changed';const session=createLessonConversation(lesson);const owner=session.interrupt();
 assert.equal(session.ask(owner,'What is iron?').text,'Iron is a chemical element.');
 assert.equal(session.resume(owner).step.board,'Element');
 assert.throws(()=>prepareLesson({...raw,level:'University'}),/school level/);
 assert.throws(()=>prepareLesson({...raw,questions:[...raw.questions,...raw.questions]}),/Duplicate/);
});
test('lesson switch and reset reject stale interruption even with identical IDs',async()=>{
 const {createLessonConversation}=await load(),{lessons}=await samples();const s=createLessonConversation(lessons[0]);const old=s.interrupt();
 s.switchLesson(lessons[1]);const current=s.interrupt();assert.equal(s.ask(old,'What is x?'),null);assert.equal(s.resume(old),null);
 assert.equal(s.ask(current,'What is x?').kind,'unsupported');s.reset();assert.equal(s.resume(current),null);
});
test('next step uses actual checkpoint, never advances during questioning',async()=>{
 const {createLessonConversation}=await load(),{lessons}=await samples();const s=createLessonConversation(lessons[0]);s.next();const owner=s.interrupt();
 assert.equal(s.ask(owner,'What is the next step').board,'x = 7');assert.equal(s.view().position,1);s.resume(owner);s.next();
 assert.equal(s.view().position,2);s.next();assert.equal(s.view().phase,'complete');
});
test('shared local recognition cancels pending checks and never starts uninstalled/cloud packs',async()=>{
 const {createQuestionCapture}=await import('../labs/free-avatar/local-recognition.mjs');
 let resolvePack,starts=0,aborts=0,captured='',recognizer,busy=false,status='';
 class Local{processLocally=false;static available(options){assert.equal(options.processLocally,true);return new Promise(r=>resolvePack=r)}start(){assert.equal(this.processLocally,true);starts++;recognizer=this}abort(){aborts++}}
 const c=createQuestionCapture({getRecognition:()=>Local,onStatus:t=>status=t,onText:t=>captured=t,onBusy:v=>busy=v});
 const pending=c.start('en-NG');c.cancel();resolvePack('available');await pending;assert.equal(starts,0);
 const unavailable=c.start('en-NG');resolvePack('downloadable');await unavailable;assert.equal(starts,0);assert.match(status,/No cloud fallback/);
 const active=c.start('en-NG');resolvePack('available');await active;assert.equal(starts,1);assert.equal(busy,true);
 recognizer.onresult({resultIndex:0,results:[Object.assign([{transcript:'Explain this step'}],{isFinal:true})]});assert.equal(captured,'Explain this step');assert.equal(aborts,1);assert.equal(busy,false);
 const active2=c.start('en-GB');resolvePack('available');await active2;const late=recognizer.onresult;c.cancel();late({resultIndex:0,results:[Object.assign([{transcript:'stale'}],{isFinal:true})]});assert.equal(captured,'Explain this step');assert.equal(aborts,2);
});
