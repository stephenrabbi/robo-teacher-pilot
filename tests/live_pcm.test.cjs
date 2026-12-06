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
