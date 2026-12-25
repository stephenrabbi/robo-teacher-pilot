// Same-origin private preview endpoint only. No remote fallback, no auto-download.
export async function checkLocalNeural(fetcher=fetch,signal){
 try{const r=await fetcher('/__robo_local_tts/status',{signal,credentials:'same-origin',cache:'no-store'});return r.ok&&(await r.json()).ready===true}catch{return false}
}
export function splitNeuralText(value){
 const text=String(value??'').trim().replace(/\s+/g,' ');
 if(!text)return [];
 const words=text.split(' '),chunks=[];let current='';
 for(const word of words){
  if(word.length>180)throw Error('A word is too long for the local speech trial.');
  if(current&&current.length+1+word.length>180){chunks.push(current);current=word}else current+=(current?' ':'')+word;
  if(/[.!?]$/.test(word)&&current.length>=60){chunks.push(current);current=''}
 }
 if(current)chunks.push(current);return chunks;
}
// Sequential synthesis and playback; cancel invalidates all late deliveries.
// Preserves the active decoded buffer/offset and all later text chunks.
export function createNeuralNarration({recorded,fetcher=fetch,onState=()=>{}}){
 let active=null,epoch=0,controller=null;
 const report=(state,message)=>onState({state,message});
 function stop(message='Local neural narration stopped.'){
  epoch++;controller?.abort();controller=null;const owned=active;active=null;
  if(owned)recorded.stop();
  report('idle',message);
 }
 function pause(){
  if(!active)return null;
  const a=active,mark=recorded.active?recorded.pause():null;
  // The current chunk is repeated if it was still synthesizing or not yet playing.
  const checkpoint=Object.freeze({type:'neural',kind:a.kind,parts:a.parts.slice(a.index),resume:mark});
  stop('Neural narration paused.');return checkpoint;
 }
 function begin(parts,{kind='lesson',resume=null,onEnd=()=>{}}={}){
  stop();if(!parts.length)return false;
  const token=++epoch,a={parts,index:0,kind};active=a;
  const owns=()=>active===a&&token===epoch;
  function fail(message){if(owns()){stop(message);report('error',message)}}
  async function play(buffer,offset){
   if(!owns())return;
   const started=await recorded.start(buffer,offset,{kind,onEnd:()=>{
    if(!owns())return;a.index++;if(a.index<a.parts.length)void generate();else{active=null;report('complete','Local neural narration finished.');onEnd()}
   }});
   if(owns()&&!started)fail('Local audio playback failed. Read the text instead.');
  }
  async function generate(){
   if(!owns())return;
   const abort=new AbortController();controller=abort;report('generating','Generating speech on your configured local computer…');
   const timer=setTimeout(()=>abort.abort(),40000);
   try{
    const r=await fetcher('/__robo_local_tts/synthesize',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:a.parts[a.index]}),signal:abort.signal});
    if(!r.ok||!r.headers.get('content-type')?.startsWith('audio/wav'))throw Error('Unavailable');
    const blob=await r.blob();if(!owns())return;
    const buffer=await recorded.decode(blob);if(!owns())return;
    controller=null;report('playing','Playing locally generated speech.');await play(buffer,0);
   }catch{fail('Local synthesis unavailable or busy. Read the text or try again.')}
   finally{clearTimeout(timer)}
  }
  if(resume?.buffer){report('playing','Resuming saved local neural audio.');void play(resume.buffer,resume.offset)}else void generate();
  return true;
 }
 return Object.freeze({start(text,options){try{return begin(splitNeuralText(text),options)}catch{report('error','Text cannot be divided into supported short chunks.');return false}},resume(checkpoint,options){return checkpoint?.type==='neural'?begin(checkpoint.parts,{...options,kind:checkpoint.kind,resume:checkpoint.resume}):false},stop,pause,get active(){return !!active}});
}
