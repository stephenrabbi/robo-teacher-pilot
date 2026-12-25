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
 for(const level of schoolLevels){const rows=coverageFor(level);assert.ok(rows.length>=20);assert.ok(rows.some(r=>r.status==='content pending'));assert.ok(rows.some(r=>r.entries.length));}
 assert.equal(coverageFor('Adult learning (18+)').length,3);
 assert.equal(coverageFor('SS3').find(r=>r.subject.id==='music').status,'content pending');
 assert.equal(coverageFor('JSS2').find(r=>r.subject.id==='english').entries.length,1);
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
