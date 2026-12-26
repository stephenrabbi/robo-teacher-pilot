const {test}=require('node:test');const assert=require('node:assert/strict');
async function setup(){
 const {createSchoolMedia}=await import('../labs/free-avatar/school-media-controller.mjs');
 let visible=true,teaching=true,active=false,armed=false,disposed=0,playing=null,pauses=0,stops=0,decoded={duration:5},resolveLoad,states=[],readyPromise=null;
 const runtime={createPassiveAvatar:async()=>({dispose(){disposed++}}),createRecordedNarration:()=>({setAvatar(){},decode:async()=>decoded,start:async(buffer,offset)=>{playing={buffer,offset};active=true;return true},pause(){active=false;pauses++;return {type:'recording',buffer:playing.buffer,offset:2}},stop(){active=false;stops++},get active(){return active},dispose(){active=false}}),createInterruptionTrial:()=>({start:async({headphonesConfirmed,isTeaching})=>{assert.equal(headphonesConfirmed,true);assert.equal(isTeaching(),active);armed=true;return true},stop(){armed=false},get active(){return armed}})};
 const media=createSchoolMedia({load:()=>readyPromise||Promise.resolve(runtime),container:{},createContext(){},visible:()=>visible,isTeaching:()=>teaching,isNarrating:()=>active,onState:s=>states.push(s)});
 return {media,decoded,states,get playing(){return playing},get pauses(){return pauses},get disposed(){return disposed},hide(){visible=false},stopTeaching(){teaching=false},delay(){readyPromise=new Promise(r=>resolveLoad=r)},release(){resolveLoad(runtime)}};
}
test('optional 3D media uses consent, retains exact recording offset, and clears on new step',async()=>{
 const f=await setup(),m=f.media;try{assert.equal(await m.enable(),true);assert.equal(await m.select({}),false);m.setConsent(true);assert.equal(await m.select({}),true);assert.equal(await m.play(),true);const saved=m.pause();assert.equal(saved.offset,2);assert.equal(await m.resume(saved),true);assert.equal(f.playing.offset,2);m.clear();assert.equal(m.hasRecording,false);assert.equal(m.resume(saved),false)}finally{m.dispose()}
});
test('VAD refuses without headphone consent and disarms on pause or reset',async()=>{
 const f=await setup(),m=f.media;try{await m.enable();assert.equal(await m.arm(false),false);assert.equal(await m.arm(true),true);assert.equal(m.armed,true);m.clear();assert.equal(m.armed,false);f.stopTeaching();assert.equal(await m.arm(true),false)}finally{m.dispose()}
});
test('late avatar load cannot become active after switching lesson or hiding',async()=>{
 const f=await setup(),m=f.media;try{f.delay();const pending=m.enable();m.clear();f.hide();f.release();assert.equal(await pending,false);assert.equal(m.ready,false)}finally{m.dispose()}
});
