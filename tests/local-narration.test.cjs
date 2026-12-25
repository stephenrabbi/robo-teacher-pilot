const {test}=require('node:test');const assert=require('node:assert/strict');
const load=()=>import('../classroom/local-narration.mjs');
function fixture(){
 const voices=[{voiceURI:'remote',name:'Remote',lang:'en-NG',localService:false},{voiceURI:'uk',name:'UK',lang:'en-GB',localService:true},{voiceURI:'ng',name:'NG',lang:'en-NG',localService:true},{voiceURI:'unk',name:'Unknown',lang:'en-NG'},{voiceURI:'fr',name:'French',lang:'fr-FR',localService:true}];
 const played=[],states=[];let cancelled=0;
 const synth={getVoices:()=>voices,speak(u){played.push(u)},cancel(){cancelled++}};
 class Utterance{constructor(text){this.text=text}}
 return {voices,played,states,synth,Utterance,get cancelled(){return cancelled}};
}
test('local voice selection excludes remote, unknown and wrong-language voices',async()=>{
 const {listLocalEnglishVoices,chooseLocalEnglishVoice,createLocalNarration}=await load(),f=fixture();
 const voices=listLocalEnglishVoices(f.synth);assert.deepEqual(voices.map(v=>v.voiceURI),['uk','ng']);assert.equal(chooseLocalEnglishVoice(voices),'ng');
 const n=createLocalNarration({...f,onState:s=>f.states.push(s)});
 assert.equal(n.start('Do not send to cloud','remote'),false);assert.equal(n.start('Do not send to cloud',''),false);assert.equal(f.played.length,0);
 n.dispose();
});
test('interrupt resumes from last confirmed word or sentence, without stale answer completion',async()=>{
 const {createLocalNarration}=await load(),f=fixture();let ended=0;
 const n=createLocalNarration({...f,onState:s=>f.states.push(s)});
 n.start('First step. Keep the equation balanced.','ng',{onEnd:()=>ended++});
 f.played[0].onend();const current=f.played[1];current.onboundary({name:'word',charIndex:5});const late=current.onend;
 const mark=n.pause();assert.equal(mark.text,'the equation balanced.');assert.equal(mark.method,'word boundary');late();assert.equal(ended,0);assert.equal(n.active,false);
 n.start('Answer sentence.','ng',{kind:'answer',onEnd:()=>n.start(mark.text,'ng')});
 f.played.at(-1).onend();assert.equal(f.played.at(-1).text,'the equation balanced.');
 n.stop();assert.equal(n.active,false);
 n.dispose();
});
test('missing boundaries never skip the current sentence and answer errors never resume',async()=>{
 const {createLocalNarration}=await load(),f=fixture();let ended=0;
 const n=createLocalNarration({...f,onState:s=>f.states.push(s)});
 n.start('Measure 2.5 metres. Next sentence.','ng');
 f.played[0].onboundary({name:'word',charIndex:2});assert.equal(n.pause().text,'Measure 2.5 metres. Next sentence.');
 n.start('Answer.','ng',{kind:'answer',onEnd:()=>ended++});f.played.at(-1).onerror();assert.equal(ended,0);
 assert.equal(f.states.at(-1).state,'error');n.dispose();
});
test('removed local voice and cancelled utterance cannot advance',async()=>{
 const {createLocalNarration}=await load(),f=fixture();let ended=0;
 const n=createLocalNarration({...f,onState:s=>f.states.push(s)});
 n.start('First. Second.','ng',{onEnd:()=>ended++});
 f.voices.splice(f.voices.findIndex(v=>v.voiceURI==='ng'),1);
 f.played[0].onend();assert.equal(f.played.length,1);assert.equal(ended,0);assert.equal(n.active,false);assert.equal(f.states.at(-1).state,'error');n.dispose();
});
