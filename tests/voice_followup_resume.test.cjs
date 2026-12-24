const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const app=fs.readFileSync('classroom/app.js','utf8');
const source=app.slice(app.indexOf('function finishHandsFreeFollowUp('),app.indexOf('function handleHandsFreePhrase('));
function setup(){
  const answer={index:0},interruptedLesson={index:2},recognition={};
  let calls=0,heard=[];
  const ctx={handsFree:{enabled:true,recognition,resumeOffer:null},currentLesson:answer,sessionToken:'synthetic',
    language:{value:'English'},teacherSpeechRequest:42,subjectClassroom:{isOpen:()=>false},
    teachingStage:{mode:'lesson'},lessonHistory:[interruptedLesson],document:{visibilityState:'visible'},
    sendButton:{disabled:false},question:{value:''},teacherSpeechPaused:false,teacherPanel:{classList:{contains:()=>false}},
    pitchVoiceDemo:false,handsFreeAutoResume:{checked:true},showHandsFreeHeard:message=>heard.push(message),
    resumeBookmarkedLessonByVoice(){calls++}};
  const context={spokenFollowUp:true,recognition,answer,answerIndex:0,interruptedLesson,learnerSession:'synthetic',spokenLanguage:'English',speechRequest:41};
  vm.createContext(ctx);vm.runInContext(source,ctx);
  return {ctx,context,calls:()=>calls,heard,finish:(played=true)=>ctx.finishHandsFreeFollowUp(played,context)};
}
test('opted-in hands-free follow-up restores the interrupted lesson once audio finishes',()=>{
  const h=setup();h.finish();assert.equal(h.calls(),1);assert.equal(h.ctx.handsFree.resumeOffer,null);
});
test('ordinary mode stays manual and existing pitch demo remains automatic',()=>{
  const h=setup();h.ctx.handsFreeAutoResume.checked=false;h.finish();assert.equal(h.calls(),0);assert.equal(h.ctx.handsFree.resumeOffer.interruptedLesson,h.context.interruptedLesson);
  h.ctx.pitchVoiceDemo=true;h.finish();assert.equal(h.calls(),1);
});
test('video and worked examples never auto-resume',()=>{
  for(const kind of ['video','example']){const h=setup();h.context.interruptedLesson[kind]={};h.finish();assert.equal(h.calls(),0)}
});
test('abort, incomplete playback and inactive voice cannot trigger a resume',()=>{
  for(const played of [false,undefined,null]){const h=setup();h.ctx.finishHandsFreeFollowUp(played,h.context);assert.equal(h.calls(),0)}
  const h=setup();h.ctx.handsFree.enabled=false;h.finish();assert.equal(h.calls(),0);
});
test('stale responses are rejected when learner, step, language, or speech ownership changes',()=>{
  for(const change of [
    h=>h.ctx.sessionToken='new-learner',h=>h.ctx.language.value='Yoruba',h=>h.ctx.teacherSpeechRequest++,
    h=>h.ctx.currentLesson={index:0},h=>h.ctx.currentLesson.index++,h=>h.ctx.handsFree.recognition={},
    h=>h.ctx.lessonHistory.push({}),h=>h.ctx.subjectClassroom.isOpen=()=>true,h=>h.ctx.teachingStage.mode='example'
  ]){const h=setup();change(h);h.finish();assert.equal(h.calls(),0);assert.equal(h.ctx.handsFree.resumeOffer,null)}
});
test('never resume into a hidden page, new question, pending request, or paused audio',()=>{
  for(const change of [h=>h.ctx.document.visibilityState='hidden',h=>h.ctx.question.value='new question',h=>h.ctx.sendButton.disabled=true,h=>h.ctx.teacherSpeechPaused=true,h=>h.ctx.teacherPanel.classList.contains=()=>true]){
    const h=setup();change(h);h.finish();assert.equal(h.calls(),0);
  }
});
test('production submit handler binds the completed speech to its session and playback request',()=>{
  assert.match(app,/const playback=speakText\(data.reply,true,true,false,spokenFollowUp\)/);
  assert.match(app,/playback\.then\(played=>finishHandsFreeFollowUp\(played,context\)\)/);
  assert.match(fs.readFileSync('classroom/index.html','utf8'),/id="handsFreeAutoResume"[^>]*autocomplete="off"/);
});
