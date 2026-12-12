import {NeuralLessonVoiceBridge} from './neural_lesson_voice_bridge.mjs';
import {mountFractionBoard} from './fraction-board.mjs';
import {createWakeListener} from './wake-phrase.mjs';
const $=id=>document.getElementById(id);
const board=mountFractionBoard({numerator:$('board-numerator'),denominator:$('board-denominator'),diagram:$('board-diagram'),equation:$('board-equation')});
$('board-reset').onclick=()=>{$('board-numerator').value='1';$('board-denominator').value='2';$('board-denominator').dispatchEvent(new Event('change'));};
let bridge=null, transport=null, connecting=false, phaseNow='closed', generation=0, boardCheckpoint=null;
const lesson=$('lesson'), answer=$('answer-video'), mode=$('response-mode');
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
const wake=Recognition?createWakeListener({Recognition,canListen:()=>phaseNow==='ready'&&!!bridge,onWake:()=>{$('wake-state').textContent='Wake phrase detected. Ask your question now.';$('ask').click();},onState:message=>{$('wake-state').textContent=message;}}):null;
if(!wake)$('wake-state').textContent='Voice interruption not supported in this browser. Use Ask a question.';
$('wake-enable').onclick=()=>{if(wake&&phaseNow==='ready'){ $('auto-end').checked=true;wake.enable(); }};
$('wake-disable').onclick=()=>{wake?.disable();$('wake-state').textContent='Voice interruption off.';};
lesson.addEventListener('play',()=>{if(['starting','recording','thinking','speaking','Press play on the video'].includes(phaseNow))lesson.pause();});
function update(phase){
  phaseNow=phase;
  if(phase==='starting'&&!boardCheckpoint)boardCheckpoint=board.snapshot();
  if(['ready','completed','closed'].includes(phase)&&boardCheckpoint){board.apply(boardCheckpoint);boardCheckpoint=null;}
  for(const id of ['board-numerator','board-denominator','board-reset'])$(id).disabled=!!boardCheckpoint;
  if(['closed','completed'].includes(phase))wake?.disable();else wake?.sync();
  $('wake-enable').disabled=!wake||phase!=='ready';
  $('wake-disable').disabled=!wake||['closed','completed'].includes(phase);
  $('board-state').textContent=({starting:'Lesson paused · preparing microphone',recording:'Lesson paused · listening to your question',thinking:'Lesson paused · preparing answer',speaking:'Lesson paused · teacher answering', 'Press play on the video':'Lesson paused · play the teacher response',ready:'Lesson reference · ready for questions',completed:'Lesson reference · question session complete',closed:'Lesson reference · continue lesson manually if needed'})[phase]||'Lesson reference · connecting';
  $('auto-end').disabled=!['closed','completed','ready'].includes(phase);
  mode.disabled=!['closed','completed'].includes(phase);
  const showAnswer=mode.value==='video'&&['thinking','speaking','Press play on the video'].includes(phase);
  $('answer-panel').hidden=!showAnswer;
  lesson.hidden=showAnswer;
  $('stage-mode').textContent=showAnswer?'Live answer':phase==='recording'?'Listening':'Lesson';

  lesson.controls=!['starting','recording','thinking','speaking','Press play on the video'].includes(phase);
  $('status').textContent=({ready:'Ready to ask',recording:'Listening…',thinking:'Thinking…',speaking:'Teacher answering…',closed:'Disconnected',completed:'Session complete — continue lesson'})[phase]||phase;
  $('ask').disabled=phase!=='ready'||!bridge;
  $('finish').disabled=phase!=='recording';
  $('connect').disabled=!['closed','completed'].includes(phase);
  $('disconnect').disabled=['closed','completed'].includes(phase);
}
$('connect').onclick=async()=>{
 if(connecting||transport||!$('key').value)return;
 connecting=true; const attempt=++generation; const secret=$('key').value; $('key').value=''; update('Connecting…');
 try{const video=mode.value==='video'?answer:null;const session=await RoboLiveVoiceTransport.connect(secret,p=>{if(attempt!==generation)return;if(bridge)bridge.status(p);else update(p);if(p==='closed'||p==='completed'){transport=null;bridge=null;}},video,command=>{if(attempt===generation&&boardCheckpoint&&board.apply(command))$('board-state').textContent='Whiteboard updated from your spoken question';},()=>$('auto-end').checked);
 if(attempt!==generation){await session.close();return;}transport=session;
 bridge=new NeuralLessonVoiceBridge($('lesson'),transport,update);update('ready');}
 catch{if(attempt===generation){update('closed');$('status').textContent='Connection failed';}}
 finally{if(attempt===generation)connecting=false;}
};
$('ask').onclick=async()=>{if(bridge){update('starting');const active=bridge;const ok=await active.ask();if(!ok && bridge===active){await transport?.close();transport=null;bridge=null;update('closed');}}};
$('finish').onclick=async()=>{if(bridge){const active=bridge;const ok=await active.finish();if(!ok && bridge===active){await transport?.close();transport=null;bridge=null;update('closed');}}};
$('disconnect').onclick=async()=>{generation++;connecting=false;bridge?.status('closed');await transport?.close();transport=null;bridge=null;update('closed');};
window.addEventListener('pagehide',()=>{wake?.disable();generation++;transport?.close();});
