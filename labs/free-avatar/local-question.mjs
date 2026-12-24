// Deliberately limited to the current equation lesson. No remote AI, no guessed answer.
const clean=value=>String(value??'').toLowerCase().normalize('NFKC')
 .replace(/[−–]/g,'-').replace(/[?!.,]/g,'').replace(/\b(two|seven|five)\b/g,w=>({two:'2',seven:'7',five:'5'})[w])
 .replace(/\b(ex|equals)\b/g,w=>w==='ex'?'x':'=').replace(/\s+/g,' ').trim();
export function answerLocalQuestion(raw){
 const q=clean(raw).replace(/^(please |teacher |robo teacher )+/,'').replace(/ please$/,'');
 if(/^(why (do we |should we |did you |must we )?add 2( to both sides)?|why (add|adding) (the same number|2) to both sides|why (both sides|do we add to both sides)|why do we (add|do the same thing) to both sides)$/.test(q))
  return {kind:'explain',board:'x − 2 + 2 = 5 + 2',text:'Adding the same number to both sides keeps an equation balanced. Adding 2 cancels −2, leaving x = 7.',clip:null};
 if(/^(what is x|what is the value of x|find x|solve (for )?x|solve x\s*-\s*2\s*=\s*5|what is the answer|what is the solution|why is x\s*=\s*7|how (do we|can i|can we) check( the answer)?|check( the answer)?|is x\s*=\s*7)$/.test(q))
  return {kind:'solution',board:'x = 7',text:'Simplify to get x = 7. Check: 7 − 2 = 5.',clip:'check'};
 if(/^(what (do we|should we) do next|what is the next step|what should i add|how (do we|can we) isolate x|how do we get x on its own)$/.test(q))
  return {kind:'step',board:'x − 2 + 2 = 5 + 2',text:'Add two to both sides of the equation.',clip:'step'};
 return {kind:'unsupported',board:null,text:'This local test only knows the current equation. Try “Why add two to both sides?”, “What is x?” or “What is the next step?”. No online service will be contacted.',clip:null};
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
