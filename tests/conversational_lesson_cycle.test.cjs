const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {createLessonController}=require('../classroom/lesson_controller.js');
const source=fs.readFileSync('classroom/app.js','utf8');
function classes(...initial){const set=new Set(initial);return {contains:k=>set.has(k),add:k=>set.add(k),remove:k=>set.delete(k),toggle(k,v){v?set.add(k):set.delete(k)}}}
function harness(){
 const original={text:'Original fractions',index:1,steps:['Introduction','2/3 = 4/6 = 6/9','Practice']};
 const older={text:'Earlier lesson',index:0,steps:['Older step']};
 const boardNode={id:'fraction-diagram'},calls=[],spoken=[],starts=[];
 let finishPlayback,resolveFetch,fetchStarted,submitPromise;
 const fetching=new Promise(r=>fetchStarted=r);
 const deferred=new Promise(r=>resolveFetch=r);
 const mode={},context={currentTime:11,state:'running',createBufferSource(){
  return {connect(){},addEventListener(){},start(time,offset){starts.push({time,offset,buffer:this.buffer})}}}};
 const buffer={duration:5};
 const ctx={currentLesson:original,lessonHistory:[older],lessonInterruption:null,teachingStage:{mode:'lesson'},
  teacherAudioContext:context,activeMathsNarration:{lesson:original,index:1,settings:'English:female:normal',chunks:[{buffer,start:10,offset:0,timeline:0}]},teacherStreamComplete:true,teacherSpeechPaused:false,
  teacherSpeechRequest:1,teacherAudioSources:new Set(),mathsNarrationCheckpoints:new Map(),lessonVisualCheckpoints:new WeakMap(),activeCoordinateGraph:null,
  lessonController:createLessonController(),classroomModeRevision:0,lessonChoreography:{timer:null},
  handsFree:{enabled:true,listening:true,processing:false,recognition:{},lastPhrase:'',lastAt:0,armedUntil:0,bargeInAt:0,ignorePauseUntil:0},
  handsFreeAutoResume:{checked:true},pitchVoiceDemo:false,sessionToken:'synthetic-session',language:{value:'English'},learnerClass:{value:'JSS2'},learnerCode:{value:'TEST'},learnerNickname:{value:'Synthetic'},
  classroom:{classList:classes()},subjectClassroom:{isOpen:()=>false},teacherPanel:{classList:classes('speaking'),dataset:{voiceGender:'female'}},teacherSpeechPace:'normal',
  canvasAnswer:{textContent:original.steps[1],focus(){}},canvasStatus:{},canvasWork:{classList:classes()},canvasEmpty:{classList:classes()},visualArea:{classList:classes('hidden')},
  visualTitle:{textContent:'Fractions'},visualCaption:{textContent:'Equal fractions'},visualGraphic:{dataset:{kind:'fraction'},childNodes:[boardNode],replaceChildren(...nodes){this.childNodes=nodes}},
  lessonDirector:{classList:classes()},lessonPauseNotice:{classList:classes('hidden')},askLessonQuestion:{addEventListener(){}},returnToLesson:{addEventListener(){}},endLesson:{addEventListener(){}},
  readAnswerButton:{disabled:false},sendButton:{disabled:false},question:{value:''},problemPreview:{},backToWhiteboard:{classList:classes()},pendingChatRecovery:null,
  document:{visibilityState:'visible',querySelector:()=>mode},navigator:{onLine:true},window:{addEventListener(){}},performance:{now:()=>1000},Date:{now:()=>10000},
  setTimeout,clearTimeout,Promise,
  stopTeacherAudio(){ctx.teacherSpeechRequest++;ctx.activeMathsNarration=null;ctx.teacherStreamComplete=false;ctx.teacherSpeechPaused=false;ctx.teacherAudioSources.clear();ctx.teacherPanel.classList.remove('speaking')},
  pauseTeacherAudio(){ctx.teacherSpeechPaused=true;context.state='suspended';ctx.teacherPanel.classList.remove('speaking');calls.push('paused')},
  resumeTeacherAudio(){ctx.teacherSpeechPaused=false;calls.push('continue-current')},clearHandsFreePhraseBuffer(){},showHandsFreeHeard(){},updateHandsFreeStatus(){},
  stopHandsFreeListening(){ctx.handsFree.listening=false},stopLessonMedia(){},recordLearningSignal(){},setLearningStatus(){},saveClassroomSnapshot(){},restoreTeacherPanel(){},
  renderCurrentLessonStep(){ctx.canvasAnswer.textContent=ctx.currentLesson.steps[ctx.currentLesson.index]},
  startLessonDirector(text,index,steps,restoring){ctx.currentLesson={text,index,steps:steps.slice()};ctx.canvasAnswer.textContent=steps[index];ctx.teachingStage.mode='lesson';ctx.lessonController.begin('lesson');calls.push(restoring?'restore-step':'new-step')},
  dismissLessonOverlays(){ctx.visualArea.classList.add('hidden')},enterTeachingStage(stage){ctx.teachingStage.mode=stage},setCanvasVoiceAvatar(){},setTeacherSpeaking(){ctx.teacherPanel.classList.add('speaking')},
  ensureAvatarAnalyser(){},prepareTeacherAudio:async()=>{context.state='running';return context},
  adaptivePromptContext:()=>'',addMessage:()=>({textContent:''}),ensureSession:async()=>ctx.sessionToken,
  fetch:(_url,options)=>{calls.push(JSON.parse(options.body));fetchStarted();return deferred},
  isConnectionFailure:()=>false,clearPendingChatRecovery(){ctx.pendingChatRecovery=null},savePendingChatRecovery(){throw Error('unexpected recovery')},keepTeachingCanvasVisible(){},
  scheduleHandsFreeRecovery(){},showCanvasAnswer(text){ctx.stopTeacherAudio();ctx.startLessonDirector(text,0,[text]);ctx.visualGraphic.childNodes=[]},
  speakText(text){spoken.push(text);ctx.stopTeacherAudio();return new Promise(r=>finishPlayback=r)},
  form:{requestSubmit(){submitPromise=ctx.submitClassroomQuestion({preventDefault(){}})},addEventListener(){}}
 };
 vm.createContext(ctx);
 function section(begin,end){vm.runInContext(source.slice(source.indexOf(begin),source.indexOf(end)),ctx)}
 section('function captureLessonCheckpoint(','function loadClassroomSnapshot()');
 section('function normalizeSpokenIntent(','function clearHandsFreePhraseBuffer(');
 section('function openHandsFreeFollowUpWindow(','function handsFreeBargeIn(');
 section('function localVadTrialEligible(','function stopHandsFreeListening(');
 section('function resumeBookmarkedLessonByVoice(','function setTeacherSpeechPace(');
 section('function isSafeHandsFreeControl(','function enableHandsFree(');
 section('function rememberMathsNarration(','// Pitch playback:');
 section('function pauseLessonForQuestion(','function renderLesson(container');
 section('function restoreLessonVisual(','function closeVisualExplanation(');
 section('let activeChatTurn=null;','// Separate early-subject workspace');
 const trial={allowNaturalPause:true,echoCancellation:true,headphonesConfirmed:true};ctx.window.RoboTeacherLocalVadTrial=trial;
 return {ctx,original,older,buffer,boardNode,calls,starts,spoken,fetching,trial,finish(ok=true){ctx.teacherSpeechRequest++;finishPlayback(ok)},submit:()=>submitPromise,respond(reply='Multiplying numerator and denominator by the same number preserves value.'){resolveFetch({ok:true,status:200,json:async()=>({reply})})}};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
test('actual VAD handoff, question handling, answer completion and buffered lesson resume form one owned cycle',async()=>{
 const h=harness(),c=h.ctx;
 assert.equal(c.handleLocalVadCandidate(h.trial,{event:'start',time:950}),true);
 assert.equal(c.teacherSpeechPaused,true);
 c.handleHandsFreePhrase('Why are these fractions equal?',.99);
 await h.fetching;assert.equal(c.lessonInterruption.step,h.original.steps[1]);
 assert.match(h.calls.find(x=>typeof x==='object').message,/2\/3 = 4\/6 = 6\/9/);
 h.respond();await h.submit();assert.equal(h.spoken.length,1);
 assert.equal(c.lessonHistory.length,2);assert.notEqual(c.currentLesson,h.original);
 h.finish();await settle();await settle();
 assert.equal(c.currentLesson.index,1);assert.equal(c.canvasAnswer.textContent,'2/3 = 4/6 = 6/9');
 assert.equal(c.lessonHistory.length,1);assert.equal(c.lessonHistory[0],h.older);
 assert.equal(h.starts.length,1);assert.equal(h.starts[0].buffer,h.buffer);assert.equal(h.starts[0].offset,1);
 assert.equal(h.spoken.length,1,'Must not request the original narration again');
});
test('delayed chat cannot overwrite a newer step, learner, session, mode or language',async()=>{
 for(const invalidate of [h=>{h.ctx.currentLesson={index:0,steps:['New lesson']};h.ctx.lessonController.begin('lesson')},h=>h.ctx.learnerCode.value='NEW',h=>h.ctx.sessionToken='new-session',h=>h.ctx.document.querySelector=()=>({}),h=>h.ctx.classroomModeRevision+=2,h=>h.ctx.language.value='Yoruba']){
  const h=harness();h.ctx.question.value='Question';h.ctx.form.requestSubmit();await h.fetching;invalidate(h);h.respond();await h.submit();
  assert.equal(h.spoken.length,0);assert.equal(h.ctx.lessonHistory.length,1);assert.equal(h.ctx.sendButton.disabled,false);
 }
});
test('provider failure preserves original checkpoint and does not add duplicate history',async()=>{
 const h=harness();h.ctx.handleLocalVadCandidate(h.trial,{event:'start',time:950});h.ctx.handleHandsFreePhrase('Why?',.99);
 await h.fetching;const saved=h.ctx.lessonInterruption;h.respond('Sorry, I had a small technical hiccup while working on that.');
 await h.submit();assert.equal(h.ctx.lessonInterruption,saved);assert.equal(h.ctx.lessonHistory.length,1);assert.equal(h.spoken.length,0);
});
test('paused current narration does not pop older return points',()=>{
 const h=harness();h.ctx.teacherSpeechPaused=true;h.ctx.continueHandsFreeTeaching();
 assert.equal(h.ctx.lessonHistory.length,1);assert.ok(h.calls.includes('continue-current'));
});
test('return to a visual restores the same rendered diagram and avoids new voice requests',()=>{
 const h=harness(),c=h.ctx;c.teachingStage.mode='visual';c.visualArea.classList.remove('hidden');
 const checkpoint=c.captureLessonCheckpoint();c.lessonHistory.push(checkpoint);
 c.teachingStage.mode='lesson';c.visualGraphic.childNodes=[];c.resumeBookmarkedLessonByVoice();
 assert.equal(c.teachingStage.mode,'visual');assert.equal(c.visualGraphic.childNodes[0],h.boardNode);assert.equal(h.spoken.length,0);
});
test('automatic stage timer cannot override an active speech or newer lesson',()=>{
 for(const invalidate of [h=>h.lessonController.begin('speech'),h=>h.currentLesson={text:'New',index:0,steps:['New']}]) {
  let run,opened=0;
  const c={lessonController:createLessonController(),currentLesson:{text:'Old',index:0,steps:['Equation']},lessonInterruption:null,
   lessonChoreography:{enabled:true,timer:null,visited:new Set()},chooseTeachingMode:()=>({mode:'visual',label:'visual'}),
   lessonChoreographyHint:{},showStepVisual:{classList:classes()},watchStepExample:{classList:classes()},checkStepUnderstanding:{classList:classes()},
   clearTimeout(){},setTimeout(fn){run=fn;return 1},showVisualExplanation(){opened++}};
  c.lessonController.begin('lesson');vm.createContext(c);
  vm.runInContext(source.slice(source.indexOf('function scheduleLessonChoreography('),source.indexOf("autoTeachToggle.addEventListener")),c);
  c.scheduleLessonChoreography();invalidate(c);run();assert.equal(opened,0);
 }
});
