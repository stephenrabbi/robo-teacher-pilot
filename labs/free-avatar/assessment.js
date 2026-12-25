import {createAssessment} from '../../classroom/lesson-assessment.mjs';
import {assessmentFromQuery} from './assessment-bank.mjs';
const $=id=>document.getElementById(id),definition=assessmentFromQuery(new URLSearchParams(location.search));
if(!definition){$('empty').hidden=false}else{
 const session=createAssessment(definition.questions);
 $('assessment-title').textContent=definition.label;
 $('assessment-scope').textContent=definition.scope;
 if(definition.entry){$('back').href='./universal.html?catalogue=1&lesson='+encodeURIComponent(definition.entry.lesson.id);$('back').textContent='Back to lesson'}
 let selected=null;
 const show=()=>{
  const v=session.view();$('quiz').hidden=v.finished;$('quiz-result').hidden=!v.finished;
  if(v.finished){
   const result=session.results();$('quiz-score').textContent=result.score+' of '+result.total+' correct ('+Math.round(100*result.score/result.total)+'%).';
   const fragment=document.createDocumentFragment();
   for(const item of result.items){
    const div=document.createElement('article');div.className='catalogue-card';
    const h=document.createElement('h3');h.textContent=(item.correct?'Correct: ':'Review: ')+item.prompt;
    const p=document.createElement('p');p.textContent='Answer: '+item.answer+' — '+item.feedback;
    const a=document.createElement('a');a.href='./universal.html?catalogue=1&lesson='+encodeURIComponent(item.lessonId);a.textContent='Review lesson';div.append(h,p,a);fragment.append(div)
   }
   $('quiz-review').replaceChildren(fragment);$('retry-missed').disabled=result.score===result.total;return;
  }
  $('quiz-progress').textContent='Question '+(v.position+1)+' of '+v.total+' · '+v.score+' correct so far';
  $('quiz-bar').max=v.total;$('quiz-bar').value=v.answered;
  $('quiz-context').hidden=!v.question.context;$('quiz-context').textContent=v.question.context??'';
  $('quiz-question').textContent=v.question.prompt;selected=v.attempt?.selected??null;
  const fragment=document.createDocumentFragment();
  v.question.options.forEach((option,index)=>{
   const label=document.createElement('label');label.className='quiz-option';
   const radio=document.createElement('input');radio.type='radio';radio.name='answer';radio.value=String(index);radio.checked=selected===index;radio.disabled=!!v.attempt;
   radio.onchange=()=>{if(session.view().revision!==v.revision)return;selected=index;$('check-answer').disabled=false};
   const span=document.createElement('span');span.dir='auto';span.textContent=option;label.append(radio,span);fragment.append(label);
  });
  $('quiz-options').replaceChildren(fragment);$('check-answer').disabled=selected===null||!!v.attempt;
  $('quiz-feedback').hidden=!v.attempt;$('next-question').hidden=!v.attempt;
  $('quiz-feedback').textContent=v.attempt?(v.attempt.correct?'Correct. ':'Not quite. Correct answer: '+v.attempt.answer+'. ')+v.attempt.feedback:'';
  $('quiz-feedback').dataset.correct=v.attempt?String(v.attempt.correct):'';
  $('next-question').textContent=v.position===v.total-1?'See results':'Next question';
  $('quiz-form').onsubmit=e=>{e.preventDefault();if(session.submit(v.question.id,selected,v.revision))show()};
  $('next-question').onclick=()=>{if(session.next(v.revision))show()};
 };
 $('retry-missed').onclick=()=>{if(session.restart({missedOnly:true}))show()};
 $('restart-all').onclick=()=>{session.restart();show()};
 show();
}
