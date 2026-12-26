import {levels,subjects,languages,termCoverage,schoolEntries,openSchoolLesson} from './school-library-model.mjs';
import {createLocalNarration,listLocalEnglishVoices,chooseLocalEnglishVoice} from '../../classroom/local-narration.mjs';
import {createQuestionCapture} from './local-recognition.mjs';
import {isLanguageLesson} from './subject-registry.mjs';
import {createSchoolVoiceFlow} from './school-voice-flow.mjs';
import {showDrawing} from './senior-drawing-board.mjs';
const $=id=>document.getElementById(id);
const option=(value,text)=>{const e=document.createElement('option');e.value=value;e.textContent=text;return e};
const fill=(id,entries)=>$(id).replaceChildren(...entries.map(([v,t])=>option(v,t)));
let active=null,owner=null,quiz=null,latestAnswer=null;
const voiceEnabled=document.body.dataset.localVoice==='on';
const synth=window.speechSynthesis;
let installed=[],voiceFlow=null;
const voiceAvailable=()=>voiceEnabled&&active&&!isLanguageLesson(active.entry.lesson);
const getVoice=()=>voiceAvailable()&&installed.some(v=>v.voiceURI===$('voice').value)?$('voice').value:'';
function updateVoice(){
 const enabled=voiceAvailable(),teaching=active?.session.view().phase==='teaching';
 $('voice-panel').hidden=!enabled;
 $('read-step').disabled=!enabled||!teaching||!getVoice()||narration.active||capture.busy;
 $('stop-voice').disabled=!narration.active&&!capture.busy;
 $('voice-question').disabled=!enabled||!teaching||capture.busy;
 $('cancel-listen').hidden=!capture.busy;
 $('ask-form').querySelector('button').disabled=capture.busy||narration.active;
 $('resume').disabled=capture.busy;
 $('read-answer').hidden=!enabled||!latestAnswer||latestAnswer.kind==='unsupported';
 $('read-answer').disabled=!getVoice()||capture.busy||narration.active;
}
const narration=createLocalNarration({synth,Utterance:window.SpeechSynthesisUtterance,onState:({state,message})=>{
 $('voice-status').textContent=message;
 $('teacher-state').textContent=state==='speaking'?'Teacher speaking':'Teacher ready';
 if(voiceEnabled)$('teacher-face').src='/classroom/assets/ai-teacher-face'+(state==='speaking'?'-speaking':'')+'.jpg';
 updateVoice();
}});
const capture=createQuestionCapture({getRecognition:()=>window.SpeechRecognition||window.webkitSpeechRecognition,onStatus:t=>$('recognition-status').textContent=t,onText:t=>$('question').value=t,onBusy:updateVoice});
voiceFlow=createSchoolVoiceFlow({narration,capture,getVoice,readStep:()=>active?.session.view().step.explanation||'',submitQuestion:text=>ask(text,true),resumeLesson:()=>resumeBoard(),onState:updateVoice,isVisible:()=>!document.hidden});
function refreshVoices(){
 if(!voiceEnabled)return;
 const before=$('voice').value;installed=listLocalEnglishVoices(synth);
 const preferred=chooseLocalEnglishVoice(installed);
 installed.sort((a,b)=>Number(b.voiceURI===preferred)-Number(a.voiceURI===preferred));
 fill('voice',[['','Text only'],...installed.map(v=>[v.voiceURI,v.name+' ('+v.lang+')'])]);
 $('voice').value=installed.some(v=>v.voiceURI===before)?before:'';
 updateVoice();
}
if(voiceEnabled){
 $('teacher-face').src='/classroom/assets/ai-teacher-face.jpg';refreshVoices();
 synth?.addEventListener?.('voiceschanged',refreshVoices);
}
$('voice').onchange=()=>voiceFlow.stop();
$('read-step').onclick=()=>voiceFlow.read();
$('stop-voice').onclick=()=>voiceFlow.stop();
$('cancel-listen').onclick=()=>capture.cancel();
$('voice-question').onclick=()=>{if(voiceAvailable()&&interrupt()){const selected=installed.find(v=>v.voiceURI===getVoice());voiceFlow.listen(selected?.lang||'en-NG')}};
$('read-answer').onclick=()=>{if(latestAnswer)voiceFlow.answer(latestAnswer.text,{supported:latestAnswer.kind!=='unsupported',autoResume:true})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)voiceFlow.stop()});
window.addEventListener('pagehide',()=>{voiceFlow.stop();synth?.removeEventListener?.('voiceschanged',refreshVoices)});

$('coverage').textContent=termCoverage.withDraft+' of '+termCoverage.slots+' class–subject–term planning cells contain drafts; not full syllabus coverage.';
fill('level',levels.map(l=>[l,l]));fill('language',languages.map(l=>[l,l]));
function updateTopics(){
 const language=$('subject').value==='languages'?$('language').value:null;
 $('language-field').hidden=!language;
 const entries=schoolEntries($('level').value,$('subject').value,$('term').value,language);
 fill('lesson',entries.map(e=>[e.lesson.id,e.lesson.topic+' ('+e.kind+')']));
 $('open').disabled=!entries.length;
 $('selection-status').textContent=entries.length?entries.length+' lesson choices. Start one to replace the current session.':'No draft lessons match this choice.';
}
function updateSubjects(){fill('subject',subjects($('level').value).map(s=>[s.id,s.name]));updateTopics()}
$('level').onchange=updateSubjects;$('subject').onchange=updateTopics;$('term').onchange=updateTopics;$('language').onchange=updateTopics;updateSubjects();
function renderLesson(){
 const view=active.session.view(),step=view.step;
 $('topic').textContent=view.level+' · '+view.subject+' — '+view.topic;
 $('step').textContent='Step '+(view.position+1)+' of '+active.entry.lesson.steps.length;
 $('board').textContent=step.board;$('detail').textContent=step.explanation;
 showDrawing($('drawing'),view.lessonId,view.position);
 $('lesson-status').textContent=view.phase==='complete'?'Lesson complete.':view.phase==='interrupted'?'Lesson paused.':'Lesson ready.';
 $('question-panel').hidden=view.phase!=='interrupted';
 $('next').disabled=view.phase!=='teaching';$('interrupt').disabled=view.phase!=='teaching';
 $('practice').disabled=!active.questionCount||view.phase==='interrupted';
 $('practice').textContent='Practise ('+active.questionCount+')';
 $('suggestions').textContent='Try “Explain this step” or '+(active.entry.lesson.suggestions[0]?'“'+active.entry.lesson.suggestions[0]+'”.':'“Give me an example”.');
 updateVoice();
}
$('open').onclick=()=>{const opened=openSchoolLesson($('lesson').value);if(!opened)return;voiceFlow.reset();active=opened;owner=null;latestAnswer=null;quiz=null;$('quiz').hidden=true;$('lesson-panel').hidden=false;$('question').value='';$('answer').textContent='';renderLesson()};
$('next').onclick=()=>{if(active){voiceFlow.reset();latestAnswer=null;active.session.next();renderLesson()}};
$('restart').onclick=()=>{if(!active)return;voiceFlow.reset();active.session.reset();owner=null;latestAnswer=null;$('question').value='';$('answer').textContent='';renderLesson()};
function interrupt(){if(!active||active.session.view().phase!=='teaching')return false;voiceFlow.interrupt();owner=active.session.interrupt();if(!owner)return false;latestAnswer=null;$('answer').textContent='';$('question').value='';renderLesson();$('question').focus();return true}
$('interrupt').onclick=interrupt;
function ask(text,spoken=false){
 if(!active||!owner||capture.busy||narration.active)return;
 const answer=active.session.ask(owner,text);if(!answer)return;
 latestAnswer=answer;$('answer').textContent=answer.text;
 if(answer.kind!=='unsupported'){$('board').textContent=answer.board;$('detail').textContent=answer.text;showDrawing($('drawing'),active.entry.lesson.id,-1)}
 else{const view=active.session.view();$('board').textContent=view.step.board;$('detail').textContent=view.step.explanation;showDrawing($('drawing'),view.lessonId,view.position)}
 updateVoice();
 if(spoken&&voiceAvailable()&&answer.kind!=='unsupported')voiceFlow.answer(answer.text,{autoResume:true});
}
$('ask-form').onsubmit=e=>{e.preventDefault();ask($('question').value)};
function resumeBoard(){if(active&&owner&&active.session.resume(owner)){owner=null;latestAnswer=null;$('question').value='';$('answer').textContent='';renderLesson();return true}return false}
$('resume').onclick=()=>voiceFlow.resume();
function renderQuiz(){
 const view=quiz.view();$('progress').textContent=view.finished?'Score: '+view.score+' of '+view.total:'Question '+(view.position+1)+' of '+view.total+' · Score '+view.score;
 $('quiz-form').hidden=view.finished;$('quiz-next').hidden=view.finished||!view.attempt;$('quiz-retry').hidden=!view.finished||view.score===view.total;
 $('feedback').textContent=view.finished?'Review feedback by retrying missed questions.':view.attempt?(view.attempt.correct?'Correct. ':'Not quite. ')+view.attempt.feedback:'';
 $('context').textContent=view.finished?'':view.question.context??'';
 if(view.finished)return;
 $('prompt').textContent=view.question.prompt;$('submit').disabled=!!view.attempt;$('options').replaceChildren();
 view.question.options.forEach((text,index)=>{const label=document.createElement('label'),radio=document.createElement('input'),span=document.createElement('span');radio.type='radio';radio.name='option';radio.value=String(index);radio.required=true;radio.checked=view.attempt?.selected===index;radio.disabled=!!view.attempt;span.dir='auto';span.textContent=text;label.append(radio,span);$('options').append(label)});
}
$('practice').onclick=()=>{if(!active||active.session.view().phase==='interrupted')return;voiceFlow.reset();quiz=active.practice();if(!quiz)return;$('lesson-panel').hidden=true;$('quiz').hidden=false;renderQuiz()};
$('quiz-form').onsubmit=e=>{e.preventDefault();if(!quiz)return;const item=$('quiz-form').querySelector('input:checked'),view=quiz.view();if(item&&view.question&&quiz.submit(view.question.id,Number(item.value),view.revision))renderQuiz()};
$('quiz-next').onclick=()=>{if(quiz&&quiz.next(quiz.view().revision))renderQuiz()};
$('quiz-retry').onclick=()=>{if(quiz&&quiz.restart({missedOnly:true}))renderQuiz()};
$('quiz-close').onclick=()=>{quiz=null;$('quiz').hidden=true;$('lesson-panel').hidden=false;renderLesson()};
