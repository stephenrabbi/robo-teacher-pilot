// Real browser DOM and lesson engine. SpeechSynthesis and utterance events are
// mocked to verify lifecycle; this does not establish real device voice quality.
const {chromium}=require('playwright');const assert=require('node:assert/strict');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}}),external=[],errors=[];
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
 await ctx.addInitScript(()=>{
  window.__played=[];window.__cancelled=0;window.__voices=[{name:'Remote',voiceURI:'remote',lang:'en-NG',localService:false},{name:'Nigerian local fixture',voiceURI:'ng',lang:'en-NG',localService:true},{name:'UK local fixture',voiceURI:'uk',lang:'en-GB',localService:true}];
  const synth={getVoices:()=>window.__voices,addEventListener(){},removeEventListener(){},cancel(){window.__cancelled++},speak(u){if(!u.voice?.localService)throw Error('Remote synthesis');window.__played.push(u);u.onstart?.()}};
  class Utterance{constructor(text){this.text=text}}
  Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:Utterance,configurable:true});
 });
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/labs/free-avatar/dist/universal.html?catalogue=1&lesson=government-branches');
 assert.deepEqual(await page.locator('#voice option').evaluateAll(o=>o.map(x=>x.value)),['','ng','uk']);
 assert.equal(await page.locator('#read-step').isDisabled(),true);await page.locator('#voice').selectOption('ng');
 await page.locator('#read-step').click();assert.equal(await page.locator('body').getAttribute('data-narration'),'speaking');
 const board=await page.locator('#board').textContent();const old=await page.evaluate(()=>window.__played.at(-1).text);
 await page.evaluate(()=>{const u=window.__played.at(-1);const index=u.text.indexOf(' ')+1;u.onboundary({name:'word',charIndex:index});window.__late=u.onend});
 await page.locator('#interrupt').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
 await page.evaluate(()=>window.__late());assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
 await page.locator('#question').fill('Why separate powers?');await page.locator('#ask').click();
 await page.locator('#read-answer').click();assert.equal(await page.locator('#listen').isDisabled(),true);
 await page.evaluate(()=>window.__played.at(-1).onend());assert.equal(await page.locator('body').getAttribute('data-phase'),'teaching');
 assert.equal(await page.locator('#board').textContent(),board);
 assert.equal(await page.evaluate(()=>window.__played.at(-1).text),old.slice(old.indexOf(' ')+1));
 await page.locator('#next').click();assert.equal(await page.locator('body').getAttribute('data-narration'),'idle');
 await page.locator('#read-step').click();await page.locator('#interrupt').click();await page.locator('#question').fill('Explain this step');await page.locator('#ask').click();
 await page.locator('#read-answer').click();await page.evaluate(()=>window.__played.at(-1).onerror());assert.equal(await page.locator('body').getAttribute('data-phase'),'interrupted');
 await page.locator('#resume').click();assert.equal(await page.locator('body').getAttribute('data-phase'),'teaching');
 await page.locator('#reset').click();assert.equal(await page.locator('body').getAttribute('data-narration'),'idle');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log(JSON.stringify({governmentNarrationLifecycle:'PASS',localOnly:true,spokenAnswerCompletionRestoresStep:true,wordBoundaryCheckpoint:true,failedAnswerDoesNotAutoResume:true,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
