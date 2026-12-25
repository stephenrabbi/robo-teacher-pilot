const {test}=require('node:test');const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');const path=require('node:path');
test('catalogue matches every repository topic and is reproducible',async()=>{
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const expected=JSON.parse(execFileSync('python',['-c','import json,curriculum;print(json.dumps([(c,t,p) for c,terms in curriculum.CURRICULUM.items() for t,topics in terms.items() for p in topics]))'],{cwd:path.resolve(__dirname,'..'),encoding:'utf8'}));
 assert.deepEqual(catalogue.filter(e=>e.kind==='worked example').map(e=>[e.lesson.level,e.term,e.lesson.topic]),expected);
 assert.equal(expected.length,47);
 execFileSync('python',['scripts/export_conversation_curriculum.py','--check'],{cwd:path.resolve(__dirname,'..')});
 assert.equal(new Set(catalogue.map(e=>e.lesson.id)).size,catalogue.length);
});
test('all listed subject choices are discoverable; unknown content never marked available',async()=>{
 const {coverageFor,catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {schoolLevels}=await import('../labs/free-avatar/subject-registry.mjs');
 for(const level of schoolLevels){const rows=coverageFor(level);assert.ok(rows.length>=20);assert.ok(rows.every(r=>r.entries.length));assert.ok(rows.some(r=>r.entries.length));}
 assert.equal(coverageFor('Adult learning (18+)').length,3);
 assert.equal(coverageFor('SS3').find(r=>r.subject.id==='music').status,'sample lesson');
 assert.deepEqual(coverageFor('unlisted level'),[]);
 assert.equal(coverageFor('JSS2').find(r=>r.subject.id==='english').entries.length,7);
 assert.ok(catalogue.every(e=>coverageFor(e.lesson.level).some(r=>r.entries.includes(e))));
});
test('each imported topic restores the original step and refuses unrelated questions',async()=>{
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 for(const {lesson} of catalogue){
  const s=createLessonConversation(lesson);s.next();const original=s.view();const ticket=s.interrupt();
  assert.equal(s.ask(ticket,'Explain this step').text,original.step.explanation);
  assert.equal(s.ask(ticket,'Unrelated unreviewed question').kind,'unsupported');
  assert.deepEqual(s.resume(ticket),{...original,revision:original.revision+1});
 }
});
test('existing director snapshot resumes its actual position; no mutation or stale ownership',async()=>{
 const {createConversationFromDirector}=await import('../classroom/lesson-context-adapter.mjs');
 for(const [level,subject,topic] of [['SS2','Economics','Scarcity'],['JSS2','English Language','Reading'],['Adult learning (18+)','Project Management','Scope']]){
  const lesson={text:'Introduction\nNext step\nConclusion',steps:['Introduction','Next step','Conclusion'],index:1};
  const s=createConversationFromDirector({id:'synthetic',level,subject,topic,product:level.startsWith('Adult')?'professional':'school',lesson});
  assert.equal(s.view().position,1);const owner=s.interrupt();assert.equal(s.ask(owner,'Explain this step').text,'Next step');lesson.steps[1]='mutated';
  assert.equal(s.resume(owner).step.board,'Next step');assert.equal(s.ask(owner,'Explain this step'),null);assert.equal(lesson.index,1);
 }
});
test('all six school classes have draft examples in every core planning slot and senior sciences',async()=>{
 const {coverageFor,coverageSummary,catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {schoolLevels}=await import('../labs/free-avatar/subject-registry.mjs');
 for(const level of schoolLevels){
  const rows=coverageFor(level);
  assert.ok(rows.filter(r=>r.subject.group==='Core').every(r=>r.entries.length>0));
  if(level.startsWith('SS'))assert.ok(rows.filter(r=>['physics','chemistry','biology'].includes(r.subject.id)).every(r=>r.entries.length>0));
 }
 assert.deepEqual(coverageSummary(schoolLevels),{slots:168,withSamples:168,pending:0,coreSlots:39,coreWithSamples:39,examples:801});
 assert.equal(catalogue.length,804);
});
test('each new prepared draft contains a supported contextual answer, example and restorable board',async()=>{
 const {coreExpansion}=await import('../labs/free-avatar/core-expansion.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(coreExpansion.length,32);
 for(const lesson of coreExpansion){
  const s=createLessonConversation(lesson);s.next();
  const original=s.view();const owner=s.interrupt();
  assert.ok(s.ask(owner,lesson.suggestions[0]).text);
  assert.equal(s.ask(owner,'Give me an example').text,original.step.example);
  assert.equal(s.resume(owner).step.board,original.step.board);
 }
});

test('all previously empty slots now have original examples and Nigerian language options stay distinct',async()=>{
 const {coverageFor,catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {electiveExpansion}=await import('../labs/free-avatar/elective-expansion.mjs');
 const {nigerianLanguageSamples}=await import('../labs/free-avatar/nigerian-language-samples.mjs');
 const {schoolLevels,isLanguageLesson}=await import('../labs/free-avatar/subject-registry.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(electiveExpansion.length,100);assert.equal(nigerianLanguageSamples.length,18);
 for(const level of schoolLevels){
   assert.ok(coverageFor(level).every(row=>row.status!=='content pending'));
   const row=coverageFor(level).find(r=>r.subject.id==='languages');
   assert.deepEqual([...new Set(row.entries.map(e=>e.lesson.subject))].sort(),['Hausa','Igbo','Yoruba']);
   assert.equal(row.entries.length,12);
   assert.ok(row.entries.every(e=>isLanguageLesson(e.lesson)));
 }
 for(const lesson of [...electiveExpansion,...nigerianLanguageSamples]){
  assert.equal(lesson.product,'school');assert.ok(catalogue.some(e=>e.lesson===lesson));
  const s=createLessonConversation(lesson);s.next();const original=s.view();const owner=s.interrupt();
  assert.equal(s.ask(owner,lesson.suggestions[0]).kind,'lesson-answer');assert.equal(s.ask(owner,'Give me an example').text,original.step.example);
  assert.equal(s.resume(owner).step.board,original.step.board);
 }
 assert.ok(isLanguageLesson({subject:'Arabic'}));assert.ok(isLanguageLesson({subject:'French'}));assert.ok(!isLanguageLesson({subject:'Physics'}));
});
