const {test}=require('node:test');const assert=require('node:assert/strict');
test('school library provides all school draft entries and denies adult lessons',async()=>{
 const {levels,subjects,languages,termCoverage,schoolEntries,openSchoolLesson}=await import('../labs/free-avatar/school-library-model.mjs');
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const ids=new Set();let questions=0;
 for(const level of levels)for(const subject of subjects(level))for(const language of subject.id==='languages'?languages:[null]){
  for(const e of schoolEntries(level,subject.id,'',language)){
   assert.ok(!ids.has(e.lesson.id));ids.add(e.lesson.id);
   const opened=openSchoolLesson(e.lesson.id);questions+=opened.questionCount;
   const s=opened.session,initial=s.view();const ticket=s.interrupt();assert.equal(s.ask(ticket,'Explain this step').text,initial.step.explanation);
   assert.equal(s.resume(ticket).step.board,initial.step.board);
   if(opened.questionCount)assert.equal(opened.practice().view().total,opened.questionCount);
  }
 }
 assert.equal(ids.size,801);assert.equal(questions,1199);assert.equal(termCoverage.withDraft,504);
 for(const e of catalogue.filter(e=>e.lesson.product==='professional'))assert.equal(openSchoolLesson(e.lesson.id),null);
 assert.deepEqual(schoolEntries('Adult learning (18+)','project','',''),[]);
 assert.deepEqual(schoolEntries('JSS1','languages','First Term'),[]);
 assert.ok(schoolEntries('JSS1','languages','First Term','Igbo').every(e=>e.lesson.subject==='Igbo'));
});
