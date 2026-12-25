import {createLessonConversation} from '../../classroom/lesson-conversation.mjs';
import {lessons as samples} from './lesson-samples.mjs';
import {catalogue} from './catalogue.mjs';
import {questionsForLesson} from './assessment-bank.mjs';
import {isLanguageLesson} from './subject-registry.mjs';
import {showDrawing} from './senior-drawing-board.mjs';
import {createQuestionCapture} from './local-recognition.mjs';
import {createNeuralNarration,checkLocalNeural} from './local-neural-narration.mjs';
import {createRecordedNarration} from './recorded-narration.mjs';
import {createInterruptionTrial} from './interrupt-trial.mjs';
import {openLocalVad} from './local-vad';
import {createPassiveAvatar} from './passive-avatar';
import {createLocalNarration,listLocalEnglishVoices,chooseLocalEnglishVoice} from '../../classroom/local-narration.mjs';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const chosen=query.get('catalogue')==='1'?catalogue.find(e=>e.lesson.id===query.get('lesson')):null;
const lessons=chosen?catalogue.filter(e=>e.lesson.level===chosen.lesson.level&&e.subjectId===chosen.subjectId).map(e=>e.lesson):samples;
let current=chosen?.lesson??lessons[0],session=createLessonConversation(current),owner=null,voiceCheckpoint=null,latestAnswer=null,deviceVoices=[],stepBuffer=null,answerBuffer=null,recordingGeneration=0,avatar=null,avatarLoading=false,avatarGeneration=0,neuralReady=false,neuralCheck=false;
for(const lesson of lessons){
 const option=document.createElement('option');option.value=lesson.id;
 option.textContent=lesson.level+' · '+lesson.subject+' — '+lesson.topic;
 $('lesson').append(option);
}
$('lesson').value=current.id;
const synth=window.speechSynthesis;
function showAvatar(show){$('universal-avatar').hidden=!show;$('portrait').hidden=show}
const recorded=createRecordedNarration({createContext:()=>new AudioContext({sampleRate:24000}),onState:({state,message})=>{
 document.body.dataset.recording=state;$('recording-status').textContent=message;
 if(state==='speaking'){showAvatar(!!avatar)}
 if(['complete','error','unavailable'].includes(state)){if(!neural.active)interruption.stop();showAvatar(false)}
 if(state==='idle')showAvatar(false);
 updateVoiceControls();
}});
const interruption=createInterruptionTrial({open:openLocalVad,onCandidate:()=>{
 const auto=$('auto-listen').checked;
 interruptLesson('Speech detected locally. Repeat your question after the microphone is ready.');
 if(auto&&owner&&!capture.busy)void capture.start($('speech-lang').value);
},onState:({state,message})=>{$('interruption-status').textContent=message;document.body.dataset.interruption=state;updateVoiceControls()}});
function speaking(){return narration.active||recorded.active||neural.active}
function clearRecordings(){recordingGeneration++;stepBuffer=null;answerBuffer=null;$('recording-consent').checked=false;$('step-recording').value='';$('answer-recording').value=''}
function clearAnswerRecording(){recordingGeneration++;answerBuffer=null;$('answer-recording').value=''}
function stopAll(){neural.stop();narration.stop();recorded.stop();interruption.stop()}

const narration=createLocalNarration({synth,Utterance:window.SpeechSynthesisUtterance,onState:({state,message})=>{
 document.body.dataset.narration=state;$('voice-status').textContent=message;
 $('portrait').classList.toggle('local-speaking',state==='speaking');if(state==='speaking')showAvatar(false);if(['complete','error','unavailable'].includes(state))interruption.stop();updateVoiceControls();
}});
const neural=createNeuralNarration({recorded,onState:({state,message})=>{
 document.body.dataset.neural=state;$('neural-status').textContent=message;
 if(['complete','error'].includes(state))interruption.stop();updateVoiceControls();
}});
function voiceSelected(){return !isLanguageLesson(current)&&deviceVoices.some(v=>v.voiceURI===$('voice').value)}
function updateVoiceControls(){
 const phase=session.view().phase,playing=speaking(),consent=$('recording-consent').checked;
 $('read-step').disabled=phase!=='teaching'||!voiceSelected()||playing||avatarLoading;
 $('stop-voice').disabled=!playing;
 $('read-answer').disabled=phase!=='interrupted'||!latestAnswer||!voiceSelected()||playing||capture.busy||avatarLoading;
 $('listen').disabled=capture.busy||playing;
 $('ask').disabled=capture.busy||playing;
 $('resume').disabled=capture.busy;
 $('play-recording').disabled=phase!=='teaching'||!stepBuffer||!consent||playing||avatarLoading;
 $('play-answer-recording').disabled=phase!=='interrupted'||!answerBuffer||!latestAnswer||!consent||playing||capture.busy||avatarLoading;
 $('step-recording').disabled=phase!=='teaching'||!consent||playing;
 $('answer-recording').disabled=phase!=='interrupted'||!latestAnswer||!consent||playing||capture.busy;
 $('voice').disabled=isLanguageLesson(current);
 $('check-neural').disabled=isLanguageLesson(current)||playing||neuralCheck;
 $('read-neural-step').disabled=isLanguageLesson(current)||!neuralReady||phase!=='teaching'||playing||avatarLoading||capture.busy;
 $('read-neural-answer').disabled=isLanguageLesson(current)||!neuralReady||phase!=='interrupted'||!latestAnswer||playing||capture.busy||avatarLoading;
 $('load-avatar').disabled=playing||avatarLoading||!!avatar;
 $('arm-interruption').disabled=phase!=='teaching'||!$('headphones-confirm').checked||interruption.active||playing||capture.busy;
 $('stop-interruption').disabled=!interruption.active;
 $('headphones-confirm').disabled=interruption.active;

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
$('listen').onclick=()=>{if(owner&&!speaking())void capture.start($('speech-lang').value)};
$('cancel-listen').onclick=()=>capture.cancel();
function render(){
 const view=session.view(),step=view.step;
 $('scope').textContent=(view.product==='school'?'Robo-Teacher':'Robo-Teacher Professional')+' · '+view.level+' · '+view.subject;
 $('language-note').hidden=!isLanguageLesson(current);
 const questions=questionsForLesson(current.id);$('practice-link').hidden=!questions.length;$('practice-link').href='./assessment.html?lesson='+encodeURIComponent(current.id);
 $('step-count').textContent='Step '+(view.position+1)+' of '+current.steps.length+' · '+step.title;
 $('board').textContent=step.board;$('detail').textContent=step.explanation;showDrawing($('lesson-drawing'),current.id,view.position);
 $('status').textContent=view.phase==='complete'?'Lesson complete. Restart or choose another lesson.':view.phase==='interrupted'?'Lesson paused at step '+(view.position+1)+'.':'Lesson ready.';
 $('next').disabled=view.phase!=='teaching';$('next').textContent=view.position===current.steps.length-1?'Finish lesson':'Next step';
 $('interrupt').disabled=view.phase!=='teaching';$('question-panel').hidden=view.phase!=='interrupted';
 if(view.phase!=='interrupted'){$('question').value='';$('question-reply').textContent=''}
 $('suggestions').textContent='Try “Explain this step”, “Give me an example”, or '+(current.suggestions.length?'“'+current.suggestions[0]+'”.':'“Summarise the lesson”.');
 document.body.dataset.phase=view.phase;updateVoiceControls();
}
$('lesson').onchange=()=>{const selected=lessons.find(l=>l.id===$('lesson').value);if(!selected)return;stopAll();capture.cancel();clearRecordings();voiceCheckpoint=null;latestAnswer=null;current=selected;session.switchLesson(selected);owner=null;render()};
$('next').onclick=()=>{stopAll();clearRecordings();voiceCheckpoint=null;latestAnswer=null;session.next();render()};
function interruptLesson(message){
 if(session.view().phase!=='teaching')return;
 voiceCheckpoint=neural.active?neural.pause():recorded.active?recorded.pause():narration.pause();
 interruption.stop();latestAnswer=null;clearAnswerRecording();owner=session.interrupt();render();
 if(message)$('status').textContent=message;if(owner)$('question').focus();
}
$('interrupt').onclick=()=>interruptLesson();
$('ask-form').onsubmit=e=>{e.preventDefault();const answer=session.ask(owner,$('question').value);if(!answer||capture.busy||speaking())return;clearAnswerRecording();latestAnswer=answer.kind==='unsupported'?null:answer;
 $('question-reply').textContent=answer.text;if(answer.kind!=='unsupported'){$('board').textContent=answer.board;$('detail').textContent=answer.text;showDrawing($('lesson-drawing'),current.id,-1)}
 else {const step=session.view().step;$('board').textContent=step.board;$('detail').textContent=step.explanation;showDrawing($('lesson-drawing'),current.id,session.view().position)}updateVoiceControls();
};
function resumeOriginal(){
 if(capture.busy)return;
 const checkpoint=voiceCheckpoint;
 if(session.resume(owner)){stopAll();capture.cancel();owner=null;voiceCheckpoint=null;latestAnswer=null;clearAnswerRecording();render();$('status').textContent='Resumed original lesson at the saved step.';
  if(checkpoint?.type==='neural'&&neuralReady&&!isLanguageLesson(current))neural.resume(checkpoint);
  else if(checkpoint?.type==='recording'&&$('recording-consent').checked)void recorded.start(checkpoint.buffer,checkpoint.offset,{kind:'lesson'});
  else if(checkpoint?.text&&voiceSelected())narration.start(checkpoint.text,$('voice').value,{kind:'lesson'});
 }
}
$('resume').onclick=resumeOriginal;
$('read-step').onclick=()=>{if(session.view().phase==='teaching'&&voiceSelected()&&!speaking())narration.start(session.view().step.explanation,$('voice').value,{kind:'lesson'})};
$('read-answer').onclick=()=>{if(owner&&latestAnswer&&!capture.busy&&voiceSelected()&&!speaking())narration.start(latestAnswer.text,$('voice').value,{kind:'answer',onEnd:resumeOriginal})};
$('check-neural').onclick=async()=>{
 if(isLanguageLesson(current)||speaking()||neuralCheck)return;neuralCheck=true;neuralReady=false;updateVoiceControls();
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),5000);
 try{neuralReady=await checkLocalNeural(fetch,abort.signal);$('neural-status').textContent=neuralReady?'Local voice configured. Actual synthesis still needs testing.':'Optional local voice not configured; text and local recordings remain available.'}
 finally{clearTimeout(timer);neuralCheck=false;updateVoiceControls()}
};
$('read-neural-step').onclick=()=>{if(!isLanguageLesson(current)&&neuralReady&&session.view().phase==='teaching'&&!speaking()&&!capture.busy)neural.start(session.view().step.explanation,{kind:'lesson'})};
$('read-neural-answer').onclick=()=>{if(!isLanguageLesson(current)&&neuralReady&&owner&&latestAnswer&&!capture.busy&&!speaking())neural.start(latestAnswer.text,{kind:'answer',onEnd:resumeOriginal})};
$('stop-voice').onclick=stopAll;
$('voice').onchange=()=>{stopAll();updateVoiceControls()};
synth?.addEventListener?.('voiceschanged',refreshVoices);
$('reset').onclick=()=>{stopAll();capture.cancel();clearRecordings();voiceCheckpoint=null;latestAnswer=null;owner=null;session.reset();render()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAll();capture.cancel();voiceCheckpoint=null}});
window.addEventListener('pagehide',()=>{synth?.removeEventListener?.('voiceschanged',refreshVoices);avatarGeneration++;neural.stop();recorded.dispose();avatar?.dispose();interruption.stop();narration.dispose();capture.cancel();clearRecordings();owner=null;session.reset()});
$('recording-consent').onchange=()=>{if(!$('recording-consent').checked){if(!neural.active){recorded.stop();interruption.stop();}clearRecordings();if(voiceCheckpoint?.type==='recording')voiceCheckpoint=null}updateVoiceControls()};
async function selectRecording(input,kind){
 const file=input.files?.[0];const token=++recordingGeneration;
 if(kind==='lesson')stepBuffer=null;else answerBuffer=null;updateVoiceControls();
 if(!file||!$('recording-consent').checked)return;
 const initialPhase=session.view().phase;
 try{
  const decoded=await recorded.decode(file);
  if(token!==recordingGeneration||session.view().phase!==initialPhase||!$('recording-consent').checked)return;
  if(kind==='lesson')stepBuffer=decoded;else answerBuffer=decoded;
  $('recording-status').textContent='Approved local recording ready.';
 }catch(error){if(token===recordingGeneration)$('recording-status').textContent=error.message||'Unable to decode recording.'}
 updateVoiceControls();
}
$('step-recording').onchange=()=>void selectRecording($('step-recording'),'lesson');
$('answer-recording').onchange=()=>void selectRecording($('answer-recording'),'answer');
$('play-recording').onclick=()=>{if(stepBuffer&&session.view().phase==='teaching'&&!speaking()&&$('recording-consent').checked)void recorded.start(stepBuffer,0,{kind:'lesson'})};
$('play-answer-recording').onclick=()=>{if(owner&&latestAnswer&&answerBuffer&&!speaking()&&!capture.busy&&$('recording-consent').checked)void recorded.start(answerBuffer,0,{kind:'answer',onEnd:resumeOriginal})};
$('load-avatar').onclick=async()=>{
 if(avatarLoading||avatar||speaking())return;avatarLoading=true;const token=++avatarGeneration;showAvatar(true);updateVoiceControls();
 $('recording-status').textContent='Loading local 3D avatar…';
 try{
  const loaded=await createPassiveAvatar($('universal-avatar'),frame=>{$('universal-avatar').dataset.mouthActivity=String(Math.round(frame.renderedActivity*100))});
  if(token!==avatarGeneration||speaking()){loaded.dispose();return}
  avatar=loaded;recorded.setAvatar(loaded);$('recording-status').textContent='3D avatar ready for approved local audio.';
 }catch{$('recording-status').textContent='Local 3D unavailable; branded portrait remains.'}
 finally{avatarLoading=false;showAvatar(false);updateVoiceControls()}
};
$('headphones-confirm').onchange=updateVoiceControls;
$('arm-interruption').onclick=()=>{if(session.view().phase==='teaching'&&!speaking()&&!capture.busy)void interruption.start({headphonesConfirmed:$('headphones-confirm').checked,isTeaching:()=>session.view().phase==='teaching'&&(recorded.active||narration.active)})};
$('stop-interruption').onclick=()=>interruption.stop();
refreshVoices();render();
