import {openLocalVad} from './local-vad';
let starting=false;
// Explicit local developer trial. The default is advisory only. An optional
// natural-pause test requires headphones and confirmed AEC; no production loader.
export async function mountClassroomVad({allowNaturalPause=false,headphonesConfirmed=false,onEvent=()=>{},base}={}){
 if(starting||window.RoboTeacherLocalVadTrial)throw Error('A VAD trial already exists');
 if(!window.localVadTrialEligible?.())throw Error('Enable existing wake-word listening first');
 if(allowNaturalPause&&!headphonesConfirmed)throw Error('Use headphones for the natural-pause trial');
 starting=true;
 let detector;
 try{
  const trial={allowNaturalPause:allowNaturalPause===true,headphonesConfirmed:headphonesConfirmed===true,echoCancellation:false,stop(){
   detector?.stop();if(window.RoboTeacherLocalVadTrial===trial)delete window.RoboTeacherLocalVadTrial;
  }};
  detector=await openLocalVad({base,onEvent(data){
   if(window.RoboTeacherLocalVadTrial!==trial)return;
   if(!window.localVadTrialEligible?.()){trial.stop();return}
   onEvent(data);
   if(data.event==='start')window.handleLocalVadCandidate?.(trial,data);
  },onError:()=>trial.stop(),onStop:()=>{if(window.RoboTeacherLocalVadTrial===trial)delete window.RoboTeacherLocalVadTrial}});
  if(detector.stopped||!window.localVadTrialEligible?.()){detector.stop();throw Error('Wake-word listening ended')}
  trial.echoCancellation=detector.echoCancellation;
  window.RoboTeacherLocalVadTrial=trial;
  return trial.stop;
 }finally{starting=false}
}
