const test=require("node:test"),assert=require("node:assert/strict");
const {createResampler,createPacketizer}=require("../classroom/live_pcm.js");
test("48k input produces exact 16k PCM duration and little endian samples",()=>{
 const convert=createResampler(48000);const bytes=convert(new Float32Array(48000).fill(-1));
 assert.equal(bytes.length,32000);assert.equal(new DataView(bytes.buffer).getInt16(0,true),-32768);
});
test("44.1k chunk boundaries do not drop or repeat samples",()=>{
 const input=Float32Array.from({length:44100},(_,i)=>Math.sin(i/20));
 const full=createResampler(44100)(input);
 const convert=createResampler(44100);const parts=[];
 for(let i=0;i<input.length;i+=127)parts.push(Buffer.from(convert(input.subarray(i,i+127))));
 assert.deepEqual(Buffer.concat(parts),Buffer.from(full));assert.equal(full.length,32000);
});
test("packetizer emits complete 40ms frames and a bounded final frame",()=>{
 const chunks=[];const p=createPacketizer(x=>chunks.push(x));
 p.push(new Uint8Array(3200));p.flush();
 assert.deepEqual(chunks.map(x=>x.length),[1280,1280,640]);
 p.push(new Uint8Array(10));p.reset();p.flush();assert.equal(chunks.length,3);
});

const vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
test("transport sends final partial PCM before end-of-question marker",async()=>{
 const sent=[];let socket,emit;
 class Socket {
  static OPEN=1;
  constructor(){socket=this;this.readyState=1;this.bufferedAmount=0;queueMicrotask(()=>{this.onopen();this.onmessage({data:JSON.stringify({type:"ready"})});});}
  send(data){sent.push(data);}
  close(){this.readyState=3;}
 }
 class AudioContext {
  async resume(){}
  async close(){}
 }
 const window={AudioContext,RoboLiveMicCapture:{async startCapture(cb){
  emit=cb;
  return {async stop(){},async finish(){emit(new Uint8Array([3,4]));}};
 }}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../classroom/live_voice_transport.js"),"utf8"),{window,location:{protocol:"https:",host:"example.test"},WebSocket:Socket,setTimeout,clearTimeout,Uint8Array});
 const transport=await window.RoboLiveVoiceTransport.connect("synthetic-test-secret");
 try {
  await transport.start();
  emit(new Uint8Array([1,2]));
  await transport.end();
  assert.deepEqual(sent,["synthetic-test-secret","start",new Uint8Array([1,2]),new Uint8Array([3,4]),"end"]);
  assert.equal(socket.readyState,1);
 }finally{await transport.close();}
});
test("worklet flush emits pending PCM and rejects post-finish microphone samples",()=>{
 let Processor;const messages=[];
 const sandbox={sampleRate:16000,AudioWorkletProcessor:class{constructor(){this.port={postMessage(data){messages.push(data);}};}},registerProcessor(name,cls){Processor=cls;}};
 vm.createContext(sandbox);
 vm.runInContext(fs.readFileSync(path.join(__dirname,"../classroom/live_pcm.js"),"utf8"),sandbox);
 vm.runInContext(fs.readFileSync(path.join(__dirname,"../classroom/live_mic_worklet.js"),"utf8").replace(/^import .*;\s*/,""),sandbox);
 const worklet=new Processor();
 worklet.process([[new Float32Array(100).fill(0.5)]]);
 assert.equal(messages.length,0);
 worklet.port.onmessage({data:"flush"});
 assert.equal(messages[0].byteLength,200);
 assert.equal(messages[1],"flushed");
 worklet.process([[new Float32Array(640).fill(0.5)]]);
 assert.equal(messages.length,2);
});
