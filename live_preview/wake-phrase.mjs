export function isWakePhrase(text){
 return typeof text==='string' && /^(?:excuse me teacher|hello robo teacher|hey robo teacher)$/.test(text.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim());
}
export function createWakeListener({Recognition,onWake,onState=()=>{},canListen=()=>false}){
 let current=null,enabled=false,generation=0;
 function stop(){generation++;const old=current;current=null;if(old){try{old.abort();}catch{}}}
 function sync(){
  if(!enabled||!canListen()){stop();return;}
  if(current)return;
  const token=++generation;
  const r=new Recognition();current=r;
  r.lang='en-NG';r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
  r.onresult=e=>{
   if(token!==generation||!enabled||!canListen())return;
   const result=e.results[e.resultIndex];
   if(result?.isFinal&&isWakePhrase(result[0]?.transcript)){stop();onWake();}
  };
  r.onerror=e=>{if(token!==generation)return;enabled=false;stop();onState('Wake phrase unavailable; use Ask a question.');};
  r.onend=()=>{if(token!==generation)return;current=null;enabled=false;onState('Wake listening ended; enable again or use Ask a question.');};
  try{r.start();onState('Listening for: Excuse me, teacher');}catch{enabled=false;stop();onState('Wake phrase unavailable; use Ask a question.');}
 }
 return {enable(){enabled=true;sync();},disable(){enabled=false;stop();},sync};
}
