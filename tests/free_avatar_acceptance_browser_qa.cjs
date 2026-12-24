// Test bundled private preview with prerecorded audio, real WebGL and local WASM.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+resolve('../upstream-source/snakers4-silero-vad/tests/data/test.wav'),...(process.env.ROBO_CHROMIUM_PATH?['--no-sandbox','--disable-dev-shm-usage']:[])]});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,permissions:['microphone']});
  const external=[],errors=[];await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
  await ctx.addInitScript(()=>{window.__tracks=[];const get=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async opt=>{const stream=await get(opt);window.__tracks.push(...stream.getTracks());return stream}});
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/labs/free-avatar/dist/acceptance.html');
  await page.locator('#prepare').click();await page.waitForFunction(()=>document.body.dataset.phase==='ready');
  await page.locator('#avatar-load').click();await page.waitForFunction(()=>document.querySelector('#avatar-load').textContent.includes('loaded'),null,{timeout:25000});
  await page.locator('#play').click();await page.waitForFunction(()=>Number(document.querySelector('#avatar').dataset.mouthActivity)>0,null,{timeout:7000});
  await page.locator('#interrupt').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
  const checkpoint=await page.locator('#checkpoint').textContent();assert.match(checkpoint,/\d+\.\d+ s/);
  await page.locator('#answer').click();assert.equal(await page.locator('#board').textContent(),'x = 7');
  await page.waitForFunction(()=>document.body.dataset.phase==='teaching',null,{timeout:15000});
  assert.equal(await page.locator('#board').textContent(),'x − 2 = 5');
  assert.equal(await page.locator('#checkpoint').textContent(),checkpoint);
  await page.locator('#reset').click();await page.locator('#headphones').check();await page.locator('#mic').click();
  await page.waitForFunction(()=>document.querySelector('#mic-state').textContent.includes('Microphone on'),null,{timeout:25000});
  await page.locator('#play').click();await page.waitForFunction(()=>document.body.dataset.phase==='interrupted',null,{timeout:15000});
  assert.match(await page.locator('#status').textContent(),/Speech detected locally/);
  await page.waitForFunction(()=>window.__tracks.length>0&&window.__tracks.every(t=>t.readyState==='ended'));
  await page.locator('#reset').click();assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  console.log(JSON.stringify({privatePreview:'PASS',manualCheckpoint:checkpoint,scriptedAnswerAndResume:true,localVadInterruption:true,tracksReleased:true,renderedMouthAnimation:true,externalRequests:0}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
