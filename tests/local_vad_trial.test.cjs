const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('classroom/app.js','utf8');
function fixture(){
 const trial={allowNaturalPause:true,echoCancellation:true,headphonesConfirmed:true,stop(){ctx.stopped++}};
 const ctx={window:{RoboTeacherLocalVadTrial:trial},handsFree:{enabled:true,listening:true,processing:false,bargeInAt:0,ignorePauseUntil:0,pending:''},
 document:{visibilityState:'visible'},currentLesson:{},subjectClassroom:{isOpen:()=>false},teachingStage:{mode:'lesson'},
 teacherSpeechPaused:false,teacherPanel:{classList:{contains:()=>true}},teacherAudioContext:{state:'running'},
 performance:{now:()=>10000},Date:{now:()=>10000},paused:0,armed:0,stopped:0,
 clearHandsFreePhraseBuffer(){},pauseTeacherAudio(){ctx.paused++;ctx.teacherSpeechPaused=true},openHandsFreeFollowUpWindow(){ctx.armed++},showHandsFreeHeard(){},clearTimeout(){}};
 vm.createContext(ctx);
 vm.runInContext(src.slice(src.indexOf('function localVadTrialEligible('),src.indexOf('function scheduleHandsFreeRecovery(')),ctx);
 return {ctx,trial,candidate:{event:'start',time:9900}};
}
test('advisory default, missing echo cancellation or headphones cannot pause',()=>{
 for(const flag of ['allowNaturalPause','echoCancellation','headphonesConfirmed']){
 const h=fixture();h.trial[flag]=false;assert.equal(h.ctx.handleLocalVadCandidate(h.trial,h.candidate),false);assert.equal(h.ctx.paused,0);
 }
});
test('natural-pause trial only pauses once, leaves existing speech recognition to receive question',()=>{
 const h=fixture();assert.equal(h.ctx.handleLocalVadCandidate(h.trial,h.candidate),true);
 assert.equal(h.ctx.handleLocalVadCandidate(h.trial,h.candidate),false);
 assert.equal(h.ctx.paused,1);assert.equal(h.ctx.armed,1);
});
test('stale events, disabled listening, hidden tabs and nonlesson stages cannot pause',()=>{
 for(const edit of [h=>h.candidate.time=8000,h=>h.ctx.handsFree.enabled=false,h=>h.ctx.handsFree.listening=false,h=>h.ctx.document.visibilityState='hidden',h=>h.ctx.teachingStage.mode='example',h=>h.ctx.handsFree.processing=true,h=>h.ctx.window.RoboTeacherLocalVadTrial={}]) {
  const h=fixture();edit(h);assert.equal(h.ctx.handleLocalVadCandidate(h.trial,h.candidate),false);assert.equal(h.ctx.paused,0);
 }
});
test('turning listening off also closes developer microphone trial',()=>{
 const h=fixture();h.ctx.stopHandsFreeListening();assert.equal(h.ctx.stopped,1);assert.equal(h.ctx.handsFree.listening,false);
});
