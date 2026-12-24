// Silero v5 ONNX streaming contract, from pinned upstream utils_vad.py.
// The caller owns the runtime/session and feeds 512 samples at 16 kHz.
export function createSileroEngine(ort,session){
 let state,context;
 function reset(){
  state=new Float32Array(2*1*128);context=new Float32Array(64);
 }
 reset();
 return {reset,async frame(samples){
  if(!(samples instanceof Float32Array)||samples.length!==512)throw Error('Expected 512 mono samples at 16000 Hz');
  const input=new Float32Array(576);input.set(context);input.set(samples,64);
  const result=await session.run({
   input:new ort.Tensor('float32',input,[1,576]),
   state:new ort.Tensor('float32',state,[2,1,128]),
   sr:new ort.Tensor('int64',BigInt64Array.of(16000n),[])
  });
  state=new Float32Array(result.stateN.data);
  context=input.slice(-64);
  const probability=Number(result.output.data[0]);
  if(!Number.isFinite(probability)||probability<0||probability>1)throw Error('Invalid model output');
  return probability;
 }};
}
