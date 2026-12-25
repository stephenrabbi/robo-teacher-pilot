// Private local speech controller. A browser voice must explicitly advertise
// localService=true. Never use an unspecified/default voice or remote fallback.
// The caller owns the classroom step, checkpoint and consent.
export function listLocalEnglishVoices(synth){
 try{return Array.from(synth?.getVoices?.()??[]).filter(v=>v.localService===true&&typeof v.voiceURI==='string'&&v.voiceURI&&/^en(?:-|$)/i.test(v.lang??''))}
 catch{return []}
}
export function chooseLocalEnglishVoice(voices){
 return [...voices].sort((a,b)=>rank(a.lang)-rank(b.lang))[0]?.voiceURI??'';
}
function rank(lang){return /^en-NG$/i.test(lang)?0:/^en-GB$/i.test(lang)?1:/^en-US$/i.test(lang)?2:3}
function chunks(text){
 // Sentence chunks avoid claiming an exact audio time where a device provides
 // no word boundaries. Never omit unplayed text, including decimal points.
 return String(text??'').trim().split(/(?<=[.!?])\s+|\n+/u).map(s=>s.trim()).filter(Boolean);
}
export function createLocalNarration({synth,Utterance,onState=()=>{},timeoutMs=45000}){
 let generation=0,active=null,timer=null,disposed=false;
 const report=(state,kind=null,message='')=>onState({state,kind,message});
 function stop(message='Narration stopped.'){
  ++generation;clearTimeout(timer);timer=null;
  const old=active;active=null;
  if(old?.utterance){old.utterance.onend=null;old.utterance.onerror=null;old.utterance.onboundary=null;old.utterance.onstart=null;}
  if(old){try{synth.cancel()}catch{}}
  report('idle',null,message);
 }
 function pause(){
  if(!active)return null;
  const a=active;
  const remaining=[a.parts[a.index].slice(a.boundary),...a.parts.slice(a.index+1)].join(' ').trim();
  const mark=Object.freeze({text:remaining,kind:a.kind,voiceURI:a.voiceURI,method:a.boundary>0?'word boundary':'sentence boundary'});
  stop('Narration paused; original step saved.');
  return mark;
 }
 function start(text,voiceURI,{kind='lesson',onEnd=()=>{}}={}){
  if(disposed)return false;stop();
  const voice=listLocalEnglishVoices(synth).find(v=>v.voiceURI===voiceURI);
  const parts=chunks(text);
  if(!voice||!parts.length||typeof Utterance!=='function'||!synth?.speak){report('unavailable',kind,'No selected installed local voice. Read the text instead.');return false}
  const token=++generation;
  const a={parts,index:0,boundary:0,voiceURI,kind,utterance:null};active=a;
  const owns=()=>!disposed&&token===generation&&active===a;
  const fail=message=>{if(!owns())return;stop(message);report('error',kind,message)};
  function play(){
   if(!owns())return;
   // Recheck the exact voice each chunk in case the installed pack disappears.
   const local=listLocalEnglishVoices(synth).find(v=>v.voiceURI===voiceURI);
   if(!local){fail('Selected local voice disappeared. Text is still available.');return}
   const sentence=a.parts[a.index];a.boundary=0;
   try{
    const u=new Utterance(sentence);u.voice=local;u.lang=local.lang;u.rate=.95;a.utterance=u;
    const ownsUtterance=()=>owns()&&a.utterance===u;
    u.onstart=()=>{if(ownsUtterance())report('speaking',kind,'Speaking with an installed local voice.')};
    u.onboundary=e=>{
     if(!ownsUtterance()||!['word','sentence'].includes(e.name)||!Number.isInteger(e.charIndex))return;
     const n=e.charIndex;
     // Start at the last reported word boundary. Repeating a word is safer
     // than skipping an unheard part. Ignore invalid offsets.
     if(n>=a.boundary&&n<sentence.length&&(n===0||/\s/u.test(sentence[n-1])))a.boundary=n;
    };
    u.onerror=()=>{if(ownsUtterance())fail('Device narration failed. Read the text instead.')};
    u.onend=()=>{
     if(!ownsUtterance())return;clearTimeout(timer);
     a.index++;
     if(a.index<a.parts.length){play();return}
     active=null;report('complete',kind,'Narration finished.');onEnd();
    };
    // Do not allow a missing platform callback to leave narration indefinitely active.
    timer=setTimeout(()=>{if(ownsUtterance())fail('Device narration timed out. Read the text instead.')},timeoutMs);
    report('starting',kind,'Starting installed local voice…');synth.speak(u);
   }catch{fail('Device narration unavailable. Read the text instead.')}
  }
  play();return Boolean(active);
 }
 return Object.freeze({start,stop,pause,get active(){return Boolean(active)},get kind(){return active?.kind??null},dispose(){disposed=true;stop()}});
}
