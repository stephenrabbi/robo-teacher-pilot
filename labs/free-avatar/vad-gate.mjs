// Voice activity is NOT speech recognition or speaker identification.
// Mark a candidate only after sustained activity, re-arm after genuine silence.
export function createVadGate({start=.85,end=.35,startFrames=8,endFrames=10,cooldownMs=1800}={}){
 let high=0,low=0,active=false,last=-Infinity;
 return {
  reset(){high=0;low=0;active=false;last=-Infinity},
  push(probability,now){
   if(!Number.isFinite(probability)||probability<0||probability>1||!Number.isFinite(now)){high=0;low=0;return null}
   if(active){
    low=probability<=end?low+1:0;
    if(low>=endFrames){active=false;high=0;low=0;return 'end'}
    return null;
   }
   high=probability>=start?high+1:0;
   if(high<startFrames||now-last<cooldownMs)return null;
   active=true;last=now;high=0;low=0;return 'start';
  }
 };
}
