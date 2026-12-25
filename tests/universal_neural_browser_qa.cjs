// Real browser audio and avatar; the WAV response is a test fixture, not Piper synthesis.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{resolve}=require('node:path');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}}),external=[],errors=[],requests=[];let available=false;
 await ctx.route('**/*',r=>{const url=new URL(r.request().url());if(url.origin!==origin){external.push(url.href);return r.abort()}
 if(url.pathname==='/__robo_local_tts/status')return r.fulfill({json:{ready:available}});
 if(url.pathname==='/__robo_local_tts/synthesize'){requests.push(r.request().postDataJSON().text);return r.fulfill({path:resolve('labs/free-avatar/dist/acceptance-assets/simple-equations-check.wav'),contentType:'audio/wav'})}
 return r.continue()});
 await ctx.addInitScript(()=>{window.__sources=[];const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t,o){window.__sources.push(o??0);return start.apply(this,arguments)}});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/labs/free-avatar/dist/universal.html?catalogue=1&lesson=government-branches');
 assert.equal(await page.locator('#read-neural-step').isDisabled(),true);
 await page.locator('#check-neural').click();await page.waitForFunction(()=>document.querySelector('#neural-status').textContent.includes('not configured'));
 assert.equal(await page.locator('#read-neural-step').isDisabled(),true);available=true;
 await page.locator('#check-neural').click();await page.waitForFunction(()=>!document.querySelector('#read-neural-step').disabled);
 const board=await page.locator('#board').textContent();
 await page.locator('#load-avatar').click();await page.waitForFunction(()=>document.querySelector('#recording-status').textContent.includes('3D avatar ready'),null,{timeout:25000});
 await page.locator('#read-neural-step').click();await page.waitForFunction(()=>Number(document.querySelector('#universal-avatar').dataset.mouthActivity)>0,null,{timeout:8000});
 await page.locator('#interrupt').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
 await page.locator('#question').fill('Why separate powers?');await page.locator('#ask').click();
 assert.match(await page.locator('#question-reply').textContent(),/accountability/);
 await page.locator('#read-neural-answer').click();await page.waitForFunction(()=>document.body.dataset.phase==='teaching'&&document.body.dataset.recording==='speaking',null,{timeout:25000});
 assert.equal(await page.locator('#board').textContent(),board);
 const offsets=await page.evaluate(()=>window.__sources);assert.equal(offsets[0],0);assert.ok(offsets.at(-1)>0);assert.equal(requests.filter(x=>x===requests[0]).length,1);assert.ok(requests.length>=2);assert.ok(requests.every(x=>x!=='Why separate powers?'));
 await page.locator('#stop-voice').click();assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log(JSON.stringify({fixtureAudio:true,avatarMouth:'PASS',resumeOffset:offsets.at(-1),restoredBoard:true,requests:requests.length,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
