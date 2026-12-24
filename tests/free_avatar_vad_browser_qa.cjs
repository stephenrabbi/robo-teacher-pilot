// Local browser acceptance using prerecorded teacher PCM and the pinned upstream
// speech fixture as a fake microphone. Never calls the live classroom or APIs.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {gunzipSync}=require('node:zlib');
const {resolve,join}=require('node:path');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
const fixture=resolve(process.env.ROBO_SILERO_SOURCE||'../upstream-source/snakers4-silero-vad','tests/data/test.wav');
function wavFromTeacherPcm(){
 const pcm=gunzipSync(readFileSync(join(__dirname,'..','classroom_narration','add-two-both-sides.pcm.gz')));
 // Wrap the existing recording in a WAV container; no new speech is generated.
 const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(pcm.length+36,4);h.write('WAVEfmt ',8);
 h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(24000,24);
 h.writeUInt32LE(48000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
 return Buffer.concat([h,pcm]);
}
(async()=>{
 const args=['--autoplay-policy=no-user-gesture-required','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream',
 '--use-file-for-fake-audio-capture='+fixture,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 if(process.env.ROBO_CHROMIUM_PATH)args.push('--no-sandbox','--disable-dev-shm-usage');
 const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args});
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,permissions:['microphone']});
  const external=[],errors=[],requests=[];
  await context.route('**/*',route=>{const url=new URL(route.request().url());if(url.origin!==origin){external.push(url.origin);return route.abort()}requests.push(url.pathname);return route.continue()});
  await context.addInitScript(()=>{
   window.__qaTracks=[];
   const get=navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
   if(get)navigator.mediaDevices.getUserMedia=async constraints=>{const stream=await get(constraints);window.__qaTracks.push(...stream.getAudioTracks());return stream};
  });
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  const base=origin+'/labs/free-avatar/dist/';
  const loadedAt=Date.now();
  await page.goto(base+'passive-preview.html');
  await page.locator('#load').click();
  await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready'),null,{timeout:20000});
  assert.equal(await page.locator('#avatar canvas').count(),1);
  const ratio=await page.locator('#avatar canvas').evaluate(c=>c.width/c.clientWidth);assert.ok(ratio<=1.26,'Mobile preview must cap render pixel ratio');
  const avatarLoadMs=Date.now()-loadedAt;
  await page.locator('#clip').setInputFiles({name:'teacher.wav',mimeType:'audio/wav',buffer:wavFromTeacherPcm()});
  const playingAt=Date.now();await page.locator('#play').click();
  await page.waitForFunction(()=>Number(document.querySelector('#avatar').dataset.renderedActivity)>5,null,{timeout:6000});
  const activity=Number(await page.locator('#avatar').getAttribute('data-rendered-activity'));
  const motionMs=Date.now()-playingAt;
  await page.locator('#pause').click();
  await page.waitForFunction(()=>document.querySelector('#status').textContent==='Paused.'&&Number(document.querySelector('#avatar').dataset.renderedActivity)<=1,null,{timeout:5000});
  await page.locator('#resume').click();
  await page.waitForFunction(()=>Number(document.querySelector('#avatar').dataset.renderedActivity)>5,null,{timeout:6000});
  await page.locator('#stop').click();
  await page.waitForFunction(()=>Number(document.querySelector('#avatar').dataset.renderedActivity)<=1);
  assert.match(await page.locator('#status').innerText(),/Stopped/);
  console.log(JSON.stringify({avatar:'PASS',avatarLoadMs,motionMs,activity,renderPixelRatio:ratio,pauseResumeStop:true}));
  await page.goto(base+'vad-preview.html');
  assert.equal(await page.evaluate(()=>window.__qaTracks.length),0,'Microphone must not start automatically');
  const vadAt=Date.now();await page.locator('#start').click();
  await page.waitForFunction(()=>document.querySelector('#status').textContent==='Sustained speech detected',null,{timeout:20000});
  const vadMs=Date.now()-vadAt;
  assert.ok(await page.evaluate(()=>window.__qaTracks.some(t=>t.readyState==='live')));
  await page.locator('#stop').click();
  await page.waitForFunction(()=>window.__qaTracks.length>0&&window.__qaTracks.every(t=>t.readyState==='ended'));
  assert.match(await page.locator('#status').innerText(),/Microphone is off/);
  await page.locator('#start').click();
  await page.locator('#stop').click();
  await page.waitForFunction(()=>window.__qaTracks.every(t=>t.readyState==='ended'),null,{timeout:5000});
  await page.waitForTimeout(300);
  assert.equal(await page.locator('#status').innerText(),'Microphone is off.');
  assert.ok(await page.evaluate(()=>window.__qaTracks.every(t=>t.readyState==='ended')));
  console.log(JSON.stringify({vad:'PASS',vadMs,trackCleanup:true,startupCancellation:true,externalRequests:external.length}));
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  assert.ok(requests.some(p=>p.endsWith('/silero_vad.onnx')));
  await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
