// Coordinates local narration and one-shot recognition with the current lesson.
// A stale microphone or narration callback must never affect another lesson.
export function createSchoolVoiceFlow({narration,capture,getVoice,readStep,submitQuestion,resumeLesson,onState=()=>{},isVisible=()=>true}){
 let epoch=0,checkpoint=null,interrupted=false,disposed=false;
 function reset(){
  epoch++;checkpoint=null;interrupted=false;capture.cancel();narration.stop();onState();
 }
 function interrupt(){
  epoch++;checkpoint=narration.pause();capture.cancel();interrupted=true;onState();
 }
 function read(){
  if(disposed||interrupted||capture.busy||!isVisible())return false;
  const voice=getVoice();return !!voice&&narration.start(readStep(),voice,{kind:'lesson'});
 }
 function listen(lang){
  if(disposed||!interrupted||narration.active||capture.busy||!isVisible())return false;
  const token=epoch;
  // Capture ends synchronously after reporting text; defer until released.
  capture.start(lang, text=>queueMicrotask(()=>{
   if(!disposed&&token===epoch&&interrupted&&!capture.busy&&isVisible())submitQuestion(text);
  }));
  return true;
 }
 function answer(text,{supported=true,autoResume=false}={}){
  if(disposed||!interrupted||capture.busy||!isVisible()||!supported)return false;
  const token=++epoch,voice=getVoice();
  if(!voice)return false;
  return narration.start(text,voice,{kind:'answer',onEnd:()=>{
   if(!disposed&&token===epoch&&interrupted&&autoResume&&isVisible())resume();
  }});
 }
 function resume(){
  if(disposed||!interrupted||capture.busy||!isVisible())return false;
  const saved=checkpoint;
  epoch++;checkpoint=null;interrupted=false;capture.cancel();narration.stop();
  if(!resumeLesson())return false;
  const voice=getVoice();
  if(saved?.type==='recording')narration.resumeCheckpoint?.(saved);
  else if(saved?.text&&voice&&saved.voiceURI===voice)narration.start(saved.text,voice,{kind:'lesson'});
  onState();return true;
 }
 function stop(){epoch++;checkpoint=null;capture.cancel();narration.stop();onState()}
 return Object.freeze({reset,interrupt,read,listen,answer,resume,stop,dispose(){reset();disposed=true;narration.dispose()},get interrupted(){return interrupted}});
}
