import {createLessonConversation} from '../../classroom/lesson-conversation.mjs';
import {lessons as samples} from './lesson-samples.mjs';
import {catalogue} from './catalogue.mjs';
import {createQuestionCapture} from './local-recognition.mjs';
import {createLocalNarration,listLocalEnglishVoices,chooseLocalEnglishVoice} from '../../classroom/local-narration.mjs';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const chosen=query.get('catalogue')==='1'?catalogue.find(e=>e.lesson.id===query.get('lesson')):null;
const lessons=chosen?catalogue.filter(e=>e.lesson.level===chosen.lesson.level&&e.subjectId===chosen.subjectId).map(e=>e.lesson):samples;
let current=chosen?.lesson??lessons[0],session=createLessonConversation(current),owner=null,voiceCheckpoint=null,latestAnswer=null,deviceVoices=[];
for(const lesson of lessons){
 const option=document.createElement('option');option.value=lesson.id;
 option.textContent=lesson.level+' · '+lesson.subject+' — '+lesson.topic;
 $('lesson').append(option);
}
$('lesson').value=current.id;
const synth=window.speechSynthesis;
const narration=createLocalNarration({synth,Utterance:window.SpeechSynthesisUtterance,onState:({state,message})=>{
 document.body.dataset.narration=state;$('voice-status').textContent=message;
 $('portrait').classList.toggle('local-speaking',state==='speaking');updateVoiceControls();
}});
function voiceSelected(){return deviceVoices.some(v=>v.voiceURI===$('voice').value)}
function updateVoiceControls(){
 const phase=session.view().phase;
 $('read-step').disabled=phase!=='teaching'||!voiceSelected()||narration.active;
 $('stop-voice').disabled=!narration.active;
 $('read-answer').disabled=phase!=='interrupted'||!latestAnswer||!voiceSelected()||narration.active||capture.busy;
 $('listen').disabled=capture.busy||narration.active;
 $('ask').disabled=capture.busy||narration.active;
 $('resume').disabled=capture.busy;
}
function refreshVoices(){
 const before=$('voice').value;deviceVoices=listLocalEnglishVoices(synth);
 const preferred=chooseLocalEnglishVoice(deviceVoices);deviceVoices.sort((a,b)=>Number(b.voiceURI===preferred)-Number(a.voiceURI===preferred));
 $('voice').replaceChildren();
 const none=document.createElement('option');none.value='';none.textContent='Text only — no local voice selected';$('voice').append(none);
 for(const voice of deviceVoices){const option=document.createElement('option');option.value=voice.voiceURI;option.textContent=voice.name+' ('+voice.lang+')';$('voice').append(option)}
 $('voice').value=deviceVoices.some(v=>v.voiceURI===before)?before:'';
 if(!narration.active)$('voice-status').textContent=preferred?'Select an installed local voice. Nigerian English is preferred when available.':'No installed local English voice detected; text remains available.';
 updateVoiceControls();
}
const capture=createQuestionCapture({getRecognition:()=>window.SpeechRecognition||window.webkitSpeechRecognition,onStatus:t=>$('recognition-status').textContent=t,onText:t=>{$('question').value=t},onBusy:busy=>{
 $('cancel-listen').disabled=!busy;$('speech-lang').disabled=busy;updateVoiceControls();
}});
$('listen').onclick=()=>{if(owner&&!narration.active)void capture.start($('speech-lang').value)};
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
 document.body.dataset.phase=view.phase;updateVoiceControls();
}
$('lesson').onchange=()=>{const selected=lessons.find(l=>l.id===$('lesson').value);if(!selected)return;narration.stop();capture.cancel();voiceCheckpoint=null;latestAnswer=null;current=selected;session.switchLesson(selected);owner=null;render()};
$('next').onclick=()=>{narration.stop();voiceCheckpoint=null;latestAnswer=null;session.next();render()};
$('interrupt').onclick=()=>{voiceCheckpoint=narration.pause();latestAnswer=null;owner=session.interrupt();render();if(owner)$('question').focus()};
$('ask-form').onsubmit=e=>{e.preventDefault();const answer=session.ask(owner,$('question').value);if(!answer||capture.busy||narration.active)return;latestAnswer=answer.kind==='unsupported'?null:answer;
 $('question-reply').textContent=answer.text;if(answer.kind!=='unsupported'){$('board').textContent=answer.board;$('detail').textContent=answer.text}
 else {const step=session.view().step;$('board').textContent=step.board;$('detail').textContent=step.explanation}updateVoiceControls();
};
function resumeOriginal(){
 if(capture.busy)return;
 const checkpoint=voiceCheckpoint;
 if(session.resume(owner)){narration.stop();capture.cancel();owner=null;voiceCheckpoint=null;latestAnswer=null;render();$('status').textContent='Resumed original lesson at the saved step.';
  if(checkpoint?.text&&voiceSelected())narration.start(checkpoint.text,$('voice').value,{kind:'lesson'});
 }
}
$('resume').onclick=resumeOriginal;
$('read-step').onclick=()=>{if(session.view().phase==='teaching'&&voiceSelected())narration.start(session.view().step.explanation,$('voice').value,{kind:'lesson'})};
$('read-answer').onclick=()=>{if(owner&&latestAnswer&&!capture.busy&&voiceSelected())narration.start(latestAnswer.text,$('voice').value,{kind:'answer',onEnd:resumeOriginal})};
$('stop-voice').onclick=()=>narration.stop();
$('voice').onchange=()=>{narration.stop();updateVoiceControls()};
synth?.addEventListener?.('voiceschanged',refreshVoices);
$('reset').onclick=()=>{narration.stop();capture.cancel();voiceCheckpoint=null;latestAnswer=null;owner=null;session.reset();render()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){narration.stop();capture.cancel();voiceCheckpoint=null}});
window.addEventListener('pagehide',()=>{synth?.removeEventListener?.('voiceschanged',refreshVoices);narration.dispose();capture.cancel();owner=null;session.reset()});
refreshVoices();render();
