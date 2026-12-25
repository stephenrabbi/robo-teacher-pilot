// Equation audio preview uses the same subject-neutral context engine as all other lessons.
import {answerLessonQuestion} from '../../classroom/lesson-conversation.mjs';
import {lessons} from './lesson-samples.mjs';
export function answerLocalQuestion(raw){
 const question=String(raw??'').toLowerCase().replace(/\b(two|seven|five)\b/g,w=>({two:'2',seven:'7',five:'5'})[w]).replace(/\b(ex|equals)\b/g,w=>w==='ex'?'x':'=');
 const result=answerLessonQuestion(lessons[0],0,question);
 if(result.kind==='unsupported')return {...result,text:'This local test only knows the current equation. Try “Why add two to both sides?”, “What is x?” or “What is the next step?”. No online service will be contacted.'};
 if(!result.clip&&['what is the next step','what do we do next'].includes(question.replace(/[?!.,]/g,'').trim()))return {...result,kind:'step',clip:'step',text:'Add two to both sides of the equation.'};
 return {...result,kind:result.clip==='check'?'solution':result.clip==='step'?'step':'explain'};
}
// Feature detection must fail closed: no prefixed cloud fallback, no automatic downloads.
export async function localPackStatus(Recognition,lang){
 if(typeof Recognition!=='function'||typeof Recognition.available!=='function')return 'unsupported';
 try{
  const recognizer=new Recognition();
  if(!('processLocally' in recognizer))return 'unsupported';
  recognizer.processLocally=true;
  if(recognizer.processLocally!==true)return 'unsupported';
  const value=await Recognition.available({langs:[lang],processLocally:true});
  return ['available','downloadable','downloading','unavailable'].includes(value)?value:'unavailable';
 }catch{return 'unavailable'}
}
export function createLocalRecognition(Recognition,lang){
 const recognition=new Recognition();
 if(!('processLocally' in recognition))throw Error('On-device recognition unavailable');
 recognition.processLocally=true;
 if(recognition.processLocally!==true)throw Error('On-device recognition unavailable');
 recognition.lang=lang;recognition.continuous=false;recognition.interimResults=false;recognition.maxAlternatives=1;
 return recognition;
}
