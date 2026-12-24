// Chromium real Web Audio and local UI + mocked on-device recognition API.
// No real transcription or network-backed recognition is asserted.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--autoplay-policy=no-user-gesture-required',...(process.env.ROBO_CHROMIUM_PATH?['--no-sandbox','--disable-dev-shm-usage']:[])]});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844}});
  const external=[],errors=[];await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
  await ctx.addInitScript(()=>{
   window.__status='available';window.__starts=0;window.__aborts=0;
   class LocalRecognition {
    processLocally=false;
    static async available(o){if(!o.processLocally)throw Error('unexpected cloud mode');return window.__status}
    start(){if(!this.processLocally)throw Error('unexpected cloud mode');window.__starts++;window.__recognizer=this}
    abort(){window.__aborts++}
   }
   Object.defineProperty(window,'SpeechRecognition',{value:LocalRecognition,configurable:true});
  });
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/labs/free-avatar/dist/acceptance.html');
  await page.locator('#prepare').click();await page.waitForFunction(()=>document.body.dataset.phase==='ready');
  await page.locator('#play').click();await page.waitForFunction(()=>document.body.dataset.phase==='teaching');await page.waitForTimeout(400);
  await page.locator('#interrupt').click();const checkpoint=await page.locator('#checkpoint').textContent();
  // Unsupported question must not fabricate an answer or resume the lesson.
  await page.locator('#question').fill('What is x if x - 2 = 10?');await page.locator('#ask').click();
  assert.match(await page.locator('#question-reply').textContent(),/only knows the current equation/);assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
  await page.evaluate(()=>window.__status='downloadable');await page.locator('#listen').click();await page.waitForFunction(()=>document.querySelector('#recognition-status').textContent.includes('No cloud fallback'));
  assert.equal(await page.evaluate(()=>window.__starts),0);
  await page.evaluate(()=>window.__status='available');await page.locator('#listen').click();await page.waitForFunction(()=>window.__starts===1);
  await page.evaluate(()=>window.__recognizer.onresult({resultIndex:0,results:[Object.assign([{transcript:'Why add two to both sides?'}],{isFinal:true})]}));
  assert.equal(await page.locator('#question').inputValue(),'Why add two to both sides?');assert.equal(await page.evaluate(()=>window.__aborts),1);
  await page.locator('#ask').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'text-answer');assert.match(await page.locator('#question-reply').textContent(),/balanced/);
  await page.locator('#resume-text').click();assert.equal(await page.locator('#board').textContent(),'x − 2 = 5');assert.equal(await page.locator('#checkpoint').textContent(),checkpoint);
  await page.waitForTimeout(150);await page.locator('#interrupt').click();
  await page.locator('#question').fill('What is x?');await page.locator('#ask').click();assert.equal(await page.locator('#board').textContent(),'x = 7');
  await page.waitForFunction(()=>document.body.dataset.phase==='teaching',null,{timeout:15000});assert.equal(await page.locator('#board').textContent(),'x − 2 = 5');
  await page.locator('#interrupt').click();await page.locator('#listen').click();await page.waitForFunction(()=>window.__starts===2);
  await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__aborts),2);assert.equal(await page.locator('body').getAttribute('data-phase'),'ready');
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  console.log(JSON.stringify({typedQuestion:'PASS',mockedOnDeviceRecognition:'PASS',unsupportedQuestionRejected:true,missingPackNoCloud:true,recognitionReleased:true,originalBoardRestored:true,externalRequests:0}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
