const {test}=require('node:test'),assert=require('node:assert/strict');
const load=()=>import('../classroom/lesson-assessment.mjs');
const draft=(id='a')=>({id,lessonId:'lesson',prompt:'2 + 3?',options:['4','5','6'],correct:1,feedback:'2 + 3 = 5.'});
test('question validation rejects duplicate options, invalid keys and missing data',async()=>{
 const {prepareQuestion,createAssessment}=await load();
 assert.throws(()=>prepareQuestion({...draft(),options:['A','A']}));
 assert.throws(()=>prepareQuestion({...draft(),correct:3}));
 assert.throws(()=>prepareQuestion({...draft(),prompt:''}));
 assert.throws(()=>createAssessment([draft(),draft()]));
 assert.throws(()=>createAssessment([]));
});
test('no answer key in current view until explicit submission, no advancing or duplicate submission',async()=>{
 const {createAssessment}=await load(),s=createAssessment([draft('a'),draft('b')]);
 let v=s.view();assert.equal(v.question.correct,undefined);assert.equal(v.question.feedback,undefined);assert.equal(s.results(),null);
 assert.equal(s.next(v.revision),null);assert.equal(s.submit('wrong',1,v.revision),null);assert.equal(s.submit('a',null,v.revision),null);
 const old=v.revision;v=s.submit('a',1,old);assert.equal(v.score,1);assert.equal(v.attempt.answer,'5');
 assert.equal(s.submit('a',0,v.revision),null);assert.equal(s.next(old),null);
 v=s.next(v.revision);assert.equal(v.question.id,'b');assert.equal(s.submit('a',1,v.revision),null);
 v=s.submit('b',0,v.revision);assert.equal(v.attempt.correct,false);
 v=s.next(v.revision);assert.equal(v.finished,true);assert.equal(s.results().score,1);
 assert.equal(s.results().items[1].feedback,'2 + 3 = 5.');
});
test('missed-only retry and original restart have separate scores, reject stale answers',async()=>{
 const {createAssessment}=await load(),s=createAssessment([draft('a'),draft('b')]);
 assert.equal(s.restart({missedOnly:true}),null);
 let v=s.view();v=s.submit('a',1,v.revision);v=s.next(v.revision);v=s.submit('b',2,v.revision);v=s.next(v.revision);
 const old=v.revision;v=s.restart({missedOnly:true});assert.equal(v.total,1);assert.equal(v.score,0);assert.equal(v.question.id,'b');assert.equal(s.submit('b',1,old),null);
 v=s.submit('b',1,v.revision);v=s.next(v.revision);assert.equal(s.results().score,1);assert.equal(s.restart({missedOnly:true}),null);assert.equal(s.restart().total,2);
});
test('questions remain linked to every repository Maths topic and all 18 proposed English term lessons',async()=>{
 const {assessmentBank,questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {englishTermEntries}=await import('../labs/free-avatar/english-term-drafts.mjs');
 assert.equal(assessmentBank.length,1199);assert.equal(englishTermEntries.length,18);
 assert.equal(new Set(assessmentBank.map(q=>q.id)).size,1199);
 for(const entry of catalogue.filter(e=>e.kind==='worked example'))assert.equal(questionsForLesson(entry.lesson.id).length,1);
 for(const entry of englishTermEntries)assert.equal(questionsForLesson(entry.lesson.id).length,2);
 for(const level of ['JSS1','JSS2','JSS3'])for(const term of termNames){
  assert.equal(questionsForTerm(level,'english',term).length,4);
  assert.ok(questionsForTerm(level,'maths',term).length>=4);
 }
 assert.equal(questionsForTerm('SS1','english','First Term').length,4);
 assert.equal(assessmentFromQuery(new URLSearchParams('lesson=missing')),null);
 assert.equal(assessmentFromQuery(new URLSearchParams('level=JSS1&subject=maths&term=First+Term')).questions.length,4);
});
test('all practice questions score correct and incorrect choices as intended without persistence',async()=>{
 const {createAssessment}=await load(),{assessmentBank}=await import('../labs/free-avatar/assessment-bank.mjs');
 for(let i=0;i<assessmentBank.length;i+=100){const batch=assessmentBank.slice(i,i+100),s=createAssessment(batch);let v=s.view();
 for(const q of batch){v=s.submit(q.id,q.correct,v.revision);assert.equal(v.attempt.correct,true);v=s.next(v.revision)}
 assert.equal(s.results().score,batch.length);v=s.restart();assert.equal(v.score,0);
 for(const q of batch){v=s.submit(q.id,(q.correct+1)%q.options.length,v.revision);assert.equal(v.attempt.correct,false);v=s.next(v.revision)}
 assert.equal(s.results().score,0);assert.equal(s.restart({missedOnly:true}).total,batch.length)}
});
test('assessment page handlers update feedback, score, retry and reject unknown lesson in a DOM fixture',async()=>{
 const oldDocument=global.document,oldLocation=global.location;
 class Element {
  constructor(){this.children=[];this.hidden=true;this.dataset={};this.textContent=''}
  append(...items){this.children.push(...items)}
  replaceChildren(...items){this.children=items.flatMap(x=>x.fragment?x.children:[x])}
 }
 const elements=new Map();
 global.document={getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id)},createElement(){return new Element()},createDocumentFragment(){const e=new Element();e.fragment=true;return e}};
 const $=id=>document.getElementById(id);
 try{
  global.location={search:'?lesson=p15-jss1-english-nouns'};
  await import('../labs/free-avatar/assessment.js?fixture1');
  assert.equal($('quiz').hidden,false);assert.match($('quiz-question').textContent,/proper noun/);
  assert.equal($('check-answer').disabled,true);
  const select=index=>{$('quiz-options').children[index].children[0].onchange();$('quiz-form').onsubmit({preventDefault(){}})};
  select(0);assert.match($('quiz-feedback').textContent,/Not quite/);assert.equal($('quiz-options').children[0].children[0].disabled,true);
  $('next-question').onclick();select(1);$('next-question').onclick();
  assert.match($('quiz-score').textContent,/1 of 2 correct/);
  $('retry-missed').onclick();assert.match($('quiz-progress').textContent,/Question 1 of 1/);select(2);$('next-question').onclick();
  assert.match($('quiz-score').textContent,/1 of 1 correct/);
  elements.clear();global.location={search:'?lesson=unknown'};await import('../labs/free-avatar/assessment.js?fixture2');assert.equal($('empty').hidden,false);
 }finally{global.document=oldDocument;global.location=oldLocation}
});

test('STEM term drafts include all 54 planned class-subject-term cells with two assessments each',async()=>{
 const {stemTermEntries}=await import('../labs/free-avatar/stem-term-drafts.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(stemTermEntries.length,54);
 const levels=['JSS1','JSS2','JSS3','SS1','SS2','SS3'];
 for(const level of levels)for(const term of termNames){
  for(const subject of level.startsWith('JSS')?['science','digital']:['physics','chemistry','biology','digital']){
   const qs=questionsForTerm(level,subject,term);
   assert.equal(qs.length,2);
   const assessment=assessmentFromQuery(new URLSearchParams({level,subject,term}));
   assert.equal(assessment.scope,level+' · '+catalogue.find(e=>e.lesson.id===qs[0].lessonId).lesson.subject);
  }
 }
 for(const {lesson,questions} of stemTermEntries){
  assert.equal(questionsForLesson(lesson.id).length,2);assert.equal(lesson.steps.length,3);
  const session=createLessonConversation(lesson);session.next();session.next();
  const before=session.view(),owner=session.interrupt();
  assert.equal(session.ask(owner,questions[0].prompt).text,questions[0].feedback);
  assert.equal(session.resume(owner).step.board,before.step.board);
 }
 assert.equal(questionsForTerm('Adult learning (18+)','digital','First Term').length,0);
});

test('humanities and business term drafts cover 72 planned class-subject-term cells with two questions each',async()=>{
 const {humanitiesTermEntries}=await import('../labs/free-avatar/humanities-term-drafts.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {catalogue}=await import('../labs/free-avatar/catalogue.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(humanitiesTermEntries.length,72);
 const levels=['JSS1','JSS2','JSS3','SS1','SS2','SS3'];
 for(const level of levels)for(const term of termNames){
  for(const subject of level.startsWith('JSS')?['history']:['history','government','economics','commerce','accounting','geography','literature']){
   const qs=questionsForTerm(level,subject,term);
   assert.equal(qs.length,2);
   const assessment=assessmentFromQuery(new URLSearchParams({level,subject,term}));
   assert.equal(assessment.scope,level+' · '+catalogue.find(e=>e.lesson.id===qs[0].lessonId).lesson.subject);
  }
 }
 for(const {lesson,questions} of humanitiesTermEntries){
  assert.equal(questionsForLesson(lesson.id).length,2);assert.equal(lesson.steps.length,2);
  const session=createLessonConversation(lesson);session.next();
  const before=session.view(),owner=session.interrupt();
  assert.equal(session.ask(owner,questions[0].prompt).text,questions[0].feedback);
  assert.equal(session.resume(owner).step.board,before.step.board);
 }
 assert.equal(questionsForTerm('Adult learning (18+)','history','First Term').length,0);
});

test('Phase 18 covers 180 selected class-subject-term slots with local quizzes and resumable boards',async()=>{
 const {practicalTermEntries}=await import('../labs/free-avatar/practical-term-drafts.mjs');
 const {schoolLevels,subjectOfferings}=await import('../labs/free-avatar/subject-registry.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 const ids=['agriculture','business','citizenship','crs','islam','solar','fashion','livestock','beauty','repairs','horticulture'];
 assert.equal(practicalTermEntries.length,180);
 for(const level of schoolLevels)for(const subject of subjectOfferings[level].filter(s=>ids.includes(s.id)))for(const term of termNames){
   const qs=questionsForTerm(level,subject.id,term);
   assert.equal(qs.length,2);
   assert.equal(assessmentFromQuery(new URLSearchParams({level,subject:subject.id,term})).scope,level+' · '+subject.name);
 }
 for(const {lesson,questions} of practicalTermEntries){
   assert.equal(lesson.product,'school');assert.equal(questionsForLesson(lesson.id).length,2);
   assert.equal(questions[0].options[questions[0].correct],lesson.topic);
   assert.equal(questions[1].options[questions[1].correct],lesson.topic);
   const s=createLessonConversation(lesson);s.next();const before=s.view(),owner=s.interrupt();
   assert.equal(s.ask(owner,'What is '+lesson.topic+'?').text,lesson.summary);
   assert.deepEqual(s.resume(owner),{...before,revision:before.revision+1});
 }
 for(const id of ids)assert.equal(questionsForTerm('Adult learning (18+)',id,'First Term').length,0);
});

test('senior core term drafts cover 36 class-subject-term slots, with independent questions and restorable boards',async()=>{
 const {seniorCoreTermEntries}=await import('../labs/free-avatar/senior-core-term-drafts.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {subjectOfferings}=await import('../labs/free-avatar/subject-registry.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(seniorCoreTermEntries.length,72);
 for(const level of ['SS1','SS2','SS3'])for(const subject of ['maths','english','further-maths','drawing'])for(const term of termNames){
  assert.equal(questionsForTerm(level,subject,term).length,4);
  assert.equal(assessmentFromQuery(new URLSearchParams({level,subject,term})).scope,level+' · '+subjectOfferings[level].find(s=>s.id===subject).name);
 }
 for(const {lesson,questions} of seniorCoreTermEntries){
  assert.equal(lesson.product,'school');assert.equal(lesson.steps.length,3);assert.equal(questionsForLesson(lesson.id).length,2);
  assert.notEqual(questions[0].prompt,questions[1].prompt);
  const s=createLessonConversation(lesson);s.next();const before=s.view(),owner=s.interrupt();
  assert.equal(s.ask(owner,questions[0].prompt).text,questions[0].feedback);
  assert.deepEqual(s.resume(owner),{...before,revision:before.revision+1});
 }
 for(const subject of ['maths','english','further-maths','drawing'])assert.equal(questionsForTerm('Adult learning (18+)',subject,'First Term').length,0);
});

test('six technical drawing sketches are scoped to worked steps and restore after a question',async()=>{
 const {seniorCoreTermEntries}=await import('../labs/free-avatar/senior-core-term-drafts.mjs');
 const {drawingForStep,paintDrawing,showDrawing}=await import('../labs/free-avatar/senior-drawing-board.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 let count=0;
 for(const {lesson} of seniorCoreTermEntries){
  const diagram=drawingForStep(lesson.id,1);if(!diagram)continue;
  count++;assert.equal(lesson.subject,'Technical Drawing');assert.ok(diagram.description);
  const calls=[],ctx=new Proxy({}, {get(o,k){return o[k]??((...args)=>calls.push([k,...args]))}});
  assert.equal(paintDrawing(ctx,lesson.id),true);assert.ok(calls.some(c=>['lineTo','arc','strokeRect'].includes(c[0])));
  const canvas={hidden:true,getContext:()=>ctx,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}};
  const session=createLessonConversation(lesson);
  assert.equal(drawingForStep(lesson.id,0),null);session.next();
  showDrawing(canvas,lesson.id,session.view().position);assert.equal(canvas.hidden,false);assert.equal(canvas['aria-label'],diagram.description);
  const before=session.view(),owner=session.interrupt();session.ask(owner,'Explain this step');
  showDrawing(canvas,lesson.id,-1);assert.equal(canvas.hidden,true);
  const restored=session.resume(owner);assert.equal(restored.step.board,before.step.board);
  showDrawing(canvas,lesson.id,restored.position);assert.equal(canvas.hidden,false);assert.equal(canvas['aria-label'],diagram.description);
 }
 assert.equal(count,6);
});

test('Phase 20 covers all 72 selected term slots with 144 linked questions and restorable lessons',async()=>{
 const {wellbeingArtsTermEntries}=await import('../labs/free-avatar/wellbeing-arts-term-drafts.mjs');
 const {schoolLevels,subjectOfferings}=await import('../labs/free-avatar/subject-registry.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 const ids=['pe','creative','physical-education','health','food','visual-arts','home-management','marketing'];
 assert.equal(wellbeingArtsTermEntries.length,72);
 for(const level of schoolLevels)for(const subject of subjectOfferings[level].filter(s=>ids.includes(s.id)))for(const term of termNames){
  assert.equal(questionsForTerm(level,subject.id,term).length,2);
  assert.equal(assessmentFromQuery(new URLSearchParams({level,subject:subject.id,term})).scope,level+' · '+subject.name);
 }
 for(const {lesson,questions} of wellbeingArtsTermEntries){
  assert.equal(lesson.product,'school');assert.equal(lesson.steps.length,3);assert.equal(questionsForLesson(lesson.id).length,2);
  assert.notEqual(questions[0].prompt,questions[1].prompt);
  const s=createLessonConversation(lesson);s.next();const before=s.view(),owner=s.interrupt();
  assert.equal(s.ask(owner,questions[0].prompt).text,questions[0].feedback);
  assert.deepEqual(s.resume(owner),{...before,revision:before.revision+1});
 }
 for(const id of ids)assert.equal(questionsForTerm('Adult learning (18+)',id,'First Term').length,0);
});

test('five new art illustrations have accessible descriptions, scoped display and exact restored state',async()=>{
 const {wellbeingArtsTermEntries}=await import('../labs/free-avatar/wellbeing-arts-term-drafts.mjs');
 const {drawingForStep,paintDrawing,showDrawing}=await import('../labs/free-avatar/senior-drawing-board.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 let count=0;
 for(const {lesson} of wellbeingArtsTermEntries){
  const diagram=drawingForStep(lesson.id,1);if(!diagram)continue;
  count++;assert.ok(['Cultural & Creative Arts','Visual Arts'].includes(lesson.subject));assert.ok(diagram.description);
  const calls=[],ctx=new Proxy({}, {get(o,k){return o[k]??((...args)=>calls.push([k,...args]))}});
  const canvas={hidden:true,getContext:()=>ctx,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}};
  const session=createLessonConversation(lesson);
  assert.equal(drawingForStep(lesson.id,0),null);assert.equal(drawingForStep(lesson.id,2),null);session.next();
  assert.equal(paintDrawing(ctx,lesson.id),true);assert.ok(calls.some(c=>['lineTo','arc','strokeRect','fillRect'].includes(c[0])));
  showDrawing(canvas,lesson.id,session.view().position);assert.equal(canvas.hidden,false);assert.equal(canvas['aria-label'],diagram.description);
  const original=session.view(),owner=session.interrupt();session.ask(owner,'Explain this step');showDrawing(canvas,lesson.id,-1);assert.equal(canvas.hidden,true);
  const restored=session.resume(owner);assert.equal(restored.step.board,original.step.board);
  showDrawing(canvas,lesson.id,restored.position);assert.equal(canvas.hidden,false);assert.equal(canvas['aria-label'],diagram.description);
 }
 assert.equal(count,5);
});

test('Phase 21 fills all remaining planning cells and separates all three Nigerian language term quizzes and lesson choices',async()=>{
 const {languageCultureTermEntries}=await import('../labs/free-avatar/language-culture-term-drafts.mjs');
 const {schoolLevels,subjectOfferings,nigerianLanguageChoices,isLanguageLesson}=await import('../labs/free-avatar/subject-registry.mjs');
 const {catalogue,termCoverageSummary,lessonChoicesFor}=await import('../labs/free-avatar/catalogue.mjs');
 const {questionsForLesson,questionsForTerm,assessmentFromQuery,termNames}=await import('../labs/free-avatar/assessment-bank.mjs');
 const {createLessonConversation}=await import('../classroom/lesson-conversation.mjs');
 assert.equal(languageCultureTermEntries.length,108);
 assert.deepEqual(termCoverageSummary(schoolLevels),{slots:504,withDraft:504,pending:0});
 for(const level of schoolLevels)for(const term of termNames){
  for(const language of nigerianLanguageChoices){
   const qs=questionsForTerm(level,'languages',term,language);
   assert.equal(qs.length,2);assert.ok(qs.every(q=>catalogue.find(e=>e.lesson.id===q.lessonId).lesson.subject===language));
   assert.equal(assessmentFromQuery(new URLSearchParams({level,subject:'languages',term,language})).scope,level+' · '+language);
  }
  assert.deepEqual(questionsForTerm(level,'languages',term),[]);
  assert.deepEqual(questionsForTerm(level,'languages',term,'French'),[]);
  assert.equal(assessmentFromQuery(new URLSearchParams({level,subject:'languages',term})),null);
  for(const subject of subjectOfferings[level].filter(s=>['french','arabic','music','catering'].includes(s.id))){
   assert.equal(questionsForTerm(level,subject.id,term).length,2);
   assert.equal(assessmentFromQuery(new URLSearchParams({level,subject:subject.id,term})).scope,level+' · '+subject.name);
  }
 }
 assert.deepEqual(questionsForTerm('SS1','french','First Term','Igbo'),[]);
 for(const {lesson,questions} of languageCultureTermEntries){
  assert.equal(lesson.product,'school');assert.equal(questionsForLesson(lesson.id).length,2);
  const entry=catalogue.find(e=>e.lesson.id===lesson.id);
  if(entry.subjectId==='languages')assert.ok(lessonChoicesFor(entry).every(l=>l.subject===lesson.subject));
  if(['Yoruba','Igbo','Hausa','French','Arabic'].includes(lesson.subject))assert.ok(isLanguageLesson(lesson));
  const s=createLessonConversation(lesson);s.next();const before=s.view(),owner=s.interrupt();
  assert.equal(s.ask(owner,questions[0].prompt).text,questions[0].feedback);
  assert.deepEqual(s.resume(owner),{...before,revision:before.revision+1});
 }
 for(const id of ['languages','french','arabic','music','catering'])assert.equal(questionsForTerm('Adult learning (18+)',id,'First Term',id==='languages'?'Yoruba':null).length,0);
});
