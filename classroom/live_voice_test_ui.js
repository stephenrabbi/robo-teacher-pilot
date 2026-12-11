"use strict";
const byId=id=>document.getElementById(id);
const buttons=["connect","start","end","disconnect"].map(byId);
let transport=null, generation=0;
function show(message,phase="closed"){
 byId("status").textContent=message;
 const enabled={closed:[0],connecting:[],ready:[1,3],recording:[2,3],busy:[3]}[phase]||[];
 buttons.forEach((button,i)=>button.disabled=!enabled.includes(i));
}
byId("connect").addEventListener("click",async()=>{
 const key=byId("secret").value;
 byId("secret").value="";
 if(!key){show("Enter the temporary test key.");return;}
 const attempt=++generation;show("Connecting…","connecting");
 try{
  const session=await window.RoboLiveVoiceTransport.connect(key,phase=>{
   if(attempt!==generation)return;
   if(phase==="closed"){transport=null;show("Connection closed.");}
   else if(phase==="ready")show("Ready. Start a question after the teacher finishes.","ready");
   else if(phase==="recording")show("Recording your question…","recording");
   else show("Preparing your answer…","busy");
  });
  if(attempt!==generation){await session.close();return;}
  transport=session;show("Connected. Start your question.","ready");
 }catch{if(attempt===generation)show("Could not connect. Check test configuration or access key.");}
});
byId("start").addEventListener("click",async()=>{
 if(!transport)return;
 show("Opening microphone…","busy");
 try{await transport.start();}catch{if(transport)show("Microphone unavailable or teacher still speaking. Try again.","ready");}
});
byId("end").addEventListener("click",async()=>{
 if(!transport)return;
 show("Sending question…","busy");
 try{await transport.end();}catch{await disconnect();}
});
async function disconnect(){
 generation++;const session=transport;transport=null;
 if(session)await session.close();
 show("Disconnected.");
}
byId("disconnect").addEventListener("click",disconnect);
window.addEventListener("pagehide",()=>{generation++;transport?.close();});
