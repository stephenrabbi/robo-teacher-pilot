export function isWakePhrase(text){
 return typeof text==='string' && /^(?:excuse me teacher|hello robo teacher|hey robo teacher)$/.test(text.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim());
}
export function createWakeListener({Recognition,onWake,onState=()=>{},canListen=()=>false,schedule=setTimeout,cancel=clearTimeout}){
 let current=null,enabled=false,generation=0,retry=null,deadline=0;
 function stop(){generation++;if(retry!==null){cancel(retry);retry=null;}const old=current;current=null;if(old){try{old.abort();}catch{}}}
 function disable(){enabled=false;stop();}
 function restart(){if(!enabled||!canListen())return;if(Date.now()>=deadline){disable();onState('Wake listening expired. Enable again or use Ask a question.');return;}retry=schedule(()=>{retry=null;sync();},350);}
 function sync(){
  if(!enabled||!canListen()){stop();return;}
  if(current||retry!==null)return;
  if(Date.now()>=deadline){disable();onState('Wake listening expired. Enable again.');return;}
  const token=++generation;
  const r=new Recognition();current=r;
  r.lang='en-NG';r.continuous=true;r.interimResults=true;r.maxAlternatives=3;
  r.onstart=()=>{if(token===generation)onState('Listening for: Excuse me, teacher');};
  r.onresult=e=>{
   if(token!==generation||!enabled||!canListen())return;
   const result=e.results[e.resultIndex];
   if(result&&Array.from(result).some(a=>isWakePhrase(a.transcript))){stop();onWake();}
   else if(result?.isFinal)onState('Speech detected; wake phrase not matched. Still listening.');
  };
  r.onerror=e=>{if(token!==generation)return;if(e.error==='no-speech'){stop();restart();return;}disable();onState('Wake recognition error: '+(e.error||'unknown')+'. Use Ask a question.');};
  r.onend=()=>{if(token!==generation)return;current=null;restart();};
  try{r.start();onState('Starting wake microphone…');}catch{disable();onState('Wake phrase unavailable; use Ask a question.');}
 }
 return {enable(){enabled=true;deadline=Date.now()+90000;sync();},disable,sync};
}
