// Real Web Audio, actual 3D rendering and Silero WASM with fake microphone.
// Existing Maths audio is used ONLY as a synthetic fixture on a non-Maths page;
// it does not represent a matching English or Government recording for learners.
const {chromium}=require('playwright');const assert=require('node:assert/strict');const {resolve}=require('node:path');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:[
 '--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+resolve('../upstream-source/snakers4-silero-vad/tests/data/test.wav')
]});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},permissions:['microphone']}),external=[],errors=[];
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
 await ctx.addInitScript(()=>{
  window.__tracks=[];window.__sources=[];window.__recognitions=0;
  const get=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async o=>{const s=await get(o);window.__tracks.push(...s.getAudioTracks());return s};
  const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t,o){window.__sources.push({offset:o??0,duration:this.buffer?.duration});return start.apply(this,arguments)};
  class Local{processLocally=false;static async available(o){if(!o.processLocally)throw Error('Remote STT');return 'available'}start(){if(!this.processLocally)throw Error('Remote STT');window.__recognitions++;window.__rec=this}abort(){}}
  Object.defineProperty(window,'SpeechRecognition',{value:Local,configurable:true});
 });
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/labs/free-avatar/dist/universal.html?catalogue=1&lesson=government-branches');
 const board=await page.locator('#board').textContent();
 await page.locator('#recording-consent').check();
 const intro=resolve('labs/free-avatar/dist/acceptance-assets/simple-equations-intro.wav'),answer=resolve('labs/free-avatar/dist/acceptance-assets/simple-equations-check.wav');
 await page.locator('#step-recording').setInputFiles(intro);await page.waitForFunction(()=>document.querySelector('#recording-status').textContent.includes('ready'));
 await page.locator('#load-avatar').click();await page.waitForFunction(()=>document.querySelector('#recording-status').textContent.includes('3D avatar ready'),null,{timeout:25000});
 await page.locator('#play-recording').click();await page.waitForFunction(()=>Number(document.querySelector('#universal-avatar').dataset.mouthActivity)>0,null,{timeout:7000});
 await page.locator('#interrupt').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
 await page.locator('#question').fill('Why separate powers?');await page.locator('#ask').click();await page.locator('#answer-recording').setInputFiles(answer);
 await page.waitForFunction(()=>!document.querySelector('#play-answer-recording').disabled);
 await page.locator('#play-answer-recording').click();await page.waitForFunction(()=>document.body.dataset.phase==='teaching'&&document.body.dataset.recording==='speaking',null,{timeout:18000});
 assert.equal(await page.locator('#board').textContent(),board);
 const offsets=await page.evaluate(()=>window.__sources.map(s=>s.offset));
 assert.equal(offsets.length,3);assert.equal(offsets[0],0);assert.equal(offsets[1],0);assert.ok(offsets[2]>0);
 await page.locator('#stop-voice').click();
 // Real detector with simulated speech: user explicitly enables both options.
 await page.locator('#headphones-confirm').check();await page.locator('#auto-listen').check();await page.locator('#arm-interruption').click();
 await page.waitForFunction(()=>document.body.dataset.interruption==='ready',null,{timeout:25000});
 await page.locator('#play-recording').click();await page.waitForFunction(()=>document.body.dataset.phase==='interrupted',null,{timeout:12000});
 await page.waitForFunction(()=>window.__recognitions===1&&window.__tracks.every(t=>t.readyState==='ended'),null,{timeout:6000});
 await page.evaluate(()=>window.__rec.onresult({resultIndex:0,results:[Object.assign([{transcript:'Why separate powers?'}],{isFinal:true})]}));
 assert.equal(await page.locator('#question').inputValue(),'Why separate powers?');await page.locator('#ask').click();assert.match(await page.locator('#question-reply').textContent(),/accountability/);
 await page.locator('#reset').click();assert.equal(await page.locator('#recording-consent').isChecked(),false);assert.equal(await page.locator('#play-recording').isDisabled(),true);
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log(JSON.stringify({universalActualAvatar:'PASS',renderedMouth:true,recordingAnswerResumeOffset:offsets[2],actualVadFakeMic:true,recognitionMock:true,micReleased:true,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
