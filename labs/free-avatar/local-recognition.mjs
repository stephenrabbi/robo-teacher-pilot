import {localPackStatus,createLocalRecognition} from './local-question.mjs';
// Explicit single-turn recognizer with fail-closed language-pack detection.
// Callers cancel on lesson switch, resume, reset or tab hiding.
export function createQuestionCapture({getRecognition,onStatus,onText,onBusy}){
 let generation=0,owned=null,timer=null,busy=false;
 function cancel(message='Microphone off.'){
  generation++;clearTimeout(timer);timer=null;
  const current=owned;owned=null;busy=false;
  if(current){current.onresult=null;current.onerror=null;current.onend=null;try{current.abort()}catch{}}
  onBusy(false);onStatus(message);
 }
 async function start(lang,onCaptured=null){
  if(busy)return;
  const token=++generation;busy=true;onBusy(true);onStatus('Checking installed local language pack…');
  timer=setTimeout(()=>{if(token===generation)cancel('Language check timed out. Type your question.')},5000);
  const Recognition=getRecognition();
  const pack=await localPackStatus(Recognition,lang);
  if(token!==generation)return;clearTimeout(timer);timer=null;
  if(pack!=='available'){cancel('Local recognition unavailable. Choose an installed language or type. No cloud fallback.');return}
  try{
   const rec=createLocalRecognition(Recognition,lang);owned=rec;
   const finish=message=>{if(token===generation&&owned===rec)cancel(message)};
   rec.onresult=event=>{
    if(token!==generation||owned!==rec)return;
    const result=event.results?.[event.resultIndex||0];
    if(result?.isFinal&&result[0]?.transcript){const text=result[0].transcript.slice(0,180);onText(text);finish(onCaptured?'Question captured locally.':'Question captured locally. Review it before submitting.');if(typeof onCaptured==='function')onCaptured(text)}
   };
   rec.onerror=()=>finish('Local recognition failed or permission denied. Type your question.');
   rec.onend=()=>finish('No final question captured. Try again or type.');
   timer=setTimeout(()=>finish('Question timed out. Try again or type.'),15000);
   rec.start();if(token===generation)onStatus('Listening locally…');
  }catch{cancel('Local recognition unavailable. Type your question.')}
 }
 return Object.freeze({start,cancel,get busy(){return busy}});
}
