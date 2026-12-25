const {chromium}=require('playwright');const assert=require('node:assert/strict');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}}),external=[],errors=[];
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
 await ctx.addInitScript(()=>{window.__starts=0;window.__aborts=0;window.__pack='available';class Local{processLocally=false;static async available(o){if(!o.processLocally)throw Error('Cloud');return window.__pack}start(){if(!this.processLocally)throw Error('Cloud');window.__starts++;window.__recognizer=this}abort(){window.__aborts++}}Object.defineProperty(window,'SpeechRecognition',{value:Local,configurable:true})});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(origin+'/labs/free-avatar/dist/universal.html');
 const ids=await page.locator('#lesson option').evaluateAll(options=>options.map(o=>o.value));assert.equal(ids.length,8);
 for(const id of ids){await page.locator('#lesson').selectOption(id);await page.locator('#next').click();const before=await page.locator('#board').textContent(),step=await page.locator('#step-count').textContent();await page.locator('#interrupt').click();
  await page.locator('#question').fill('Give me an example');await page.locator('#ask').click();assert.ok((await page.locator('#question-reply').textContent()).length>10);
  await page.locator('#resume').click();assert.equal(await page.locator('#board').textContent(),before);assert.equal(await page.locator('#step-count').textContent(),step);
 }
 await page.locator('#lesson').selectOption('main-idea');await page.locator('#interrupt').click();await page.evaluate(()=>window.__pack='downloadable');await page.locator('#listen').click();await page.waitForFunction(()=>document.querySelector('#recognition-status').textContent.includes('No cloud fallback'));assert.equal(await page.evaluate(()=>window.__starts),0);
 await page.evaluate(()=>window.__pack='available');await page.locator('#listen').click();await page.waitForFunction(()=>window.__starts===1);
 await page.evaluate(()=>window.__recognizer.onresult({resultIndex:0,results:[Object.assign([{transcript:'What is the main idea?'}],{isFinal:true})]}));await page.locator('#ask').click();assert.match(await page.locator('#question-reply').textContent(),/Amina/);
 await page.locator('#listen').click();await page.waitForFunction(()=>window.__starts===2);await page.locator('#lesson').selectOption('motion');assert.equal(await page.evaluate(()=>window.__aborts),2);
 await page.locator('#interrupt').click();await page.locator('#question').fill('What is the main idea?');await page.locator('#ask').click();assert.match(await page.locator('#question-reply').textContent(),/do not have a reviewed answer/);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log(JSON.stringify({universalLessons:ids.length,originalBoardAndStepRestored:true,questionIsolation:true,mockedLocalRecognition:true,micCancellation:true,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
