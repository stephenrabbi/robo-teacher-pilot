import {createLessonConversation} from '../../classroom/lesson-conversation.mjs';
import {lessons as samples} from './lesson-samples.mjs';
import {catalogue} from './catalogue.mjs';
import {createQuestionCapture} from './local-recognition.mjs';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const chosen=query.get('catalogue')==='1'?catalogue.find(e=>e.lesson.id===query.get('lesson')):null;
const lessons=chosen?catalogue.filter(e=>e.lesson.level===chosen.lesson.level&&e.subjectId===chosen.subjectId).map(e=>e.lesson):samples;
let current=chosen?.lesson??lessons[0],session=createLessonConversation(current),owner=null;
for(const lesson of lessons){
 const option=document.createElement('option');option.value=lesson.id;
 option.textContent=lesson.level+' · '+lesson.subject+' — '+lesson.topic;
 $('lesson').append(option);
}
$('lesson').value=current.id;
const capture=createQuestionCapture({getRecognition:()=>window.SpeechRecognition||window.webkitSpeechRecognition,onStatus:t=>$('recognition-status').textContent=t,onText:t=>{$('question').value=t},onBusy:busy=>{
 $('listen').disabled=busy;$('cancel-listen').disabled=!busy;$('ask').disabled=busy;$('speech-lang').disabled=busy;
}});
$('listen').onclick=()=>{if(owner)void capture.start($('speech-lang').value)};
$('cancel-listen').onclick=()=>capture.cancel();
function render(){
 const view=session.view(),step=view.step;
 $('scope').textContent=(view.product==='school'?'Robo-Teacher':'Robo-Teacher Professional')+' · '+view.level+' · '+view.subject;
 $('step-count').textContent='Step '+(view.position+1)+' of '+current.steps.length+' · '+step.title;
 $('board').textContent=step.board;$('detail').textContent=step.explanation;
 $('status').textContent=view.phase==='complete'?'Lesson complete. Restart or choose another lesson.':view.phase==='interrupted'?'Lesson paused at step '+(view.position+1)+'.':'Lesson ready.';
 $('next').disabled=view.phase!=='teaching';$('next').textContent=view.position===current.steps.length-1?'Finish lesson':'Next step';
 $('interrupt').disabled=view.phase!=='teaching';$('question-panel').hidden=view.phase!=='interrupted';
 if(view.phase!=='interrupted'){$('question').value='';$('question-reply').textContent=''}
 $('suggestions').textContent='Try “Explain this step”, “Give me an example”, or '+(current.suggestions.length?'“'+current.suggestions[0]+'”.':'“Summarise the lesson”.');
 document.body.dataset.phase=view.phase;
}
$('lesson').onchange=()=>{const selected=lessons.find(l=>l.id===$('lesson').value);if(!selected)return;capture.cancel();current=selected;session.switchLesson(selected);owner=null;render()};
$('next').onclick=()=>{session.next();render()};
$('interrupt').onclick=()=>{owner=session.interrupt();render();if(owner)$('question').focus()};
$('ask-form').onsubmit=e=>{e.preventDefault();const answer=session.ask(owner,$('question').value);if(!answer||capture.busy)return;
 $('question-reply').textContent=answer.text;if(answer.kind!=='unsupported'){$('board').textContent=answer.board;$('detail').textContent=answer.text}
 else {const step=session.view().step;$('board').textContent=step.board;$('detail').textContent=step.explanation}
};
$('resume').onclick=()=>{if(session.resume(owner)){capture.cancel();owner=null;render();$('status').textContent='Resumed original lesson at the saved step.'}};
$('reset').onclick=()=>{capture.cancel();owner=null;session.reset();render()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)capture.cancel()});
window.addEventListener('pagehide',()=>{capture.cancel();owner=null;session.reset()});
render();
