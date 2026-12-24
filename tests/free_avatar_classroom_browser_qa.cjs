// Combined local staging test. Real avatar, Web Audio, Silero WASM and fake
// microphone fixture; synthetic recognized words and mocked tutor responses.
// No live learner account, paid API, or production deployment.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {gunzipSync}=require('node:zlib');
const {join,resolve}=require('node:path');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
const fixture=resolve(process.env.ROBO_SILERO_SOURCE||'../upstream-source/snakers4-silero-vad','tests/data/test.wav');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:[
 '--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',
 '--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+fixture,
 ...(process.env.ROBO_CHROMIUM_PATH?['--no-sandbox','--disable-dev-shm-usage']:[])
 ]});
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,permissions:['microphone']});
  const original='Add two to both sides of the equation.',answer='Adding the same number keeps both sides equal.';
  const pcm=gunzipSync(readFileSync(join(__dirname,'..','classroom_narration','add-two-both-sides.pcm.gz')));
  const cues=readFileSync(join(__dirname,'..','classroom_narration','add-two-both-sides.cues.json'),'utf8').trim();
  const requests=[],questions=[],external=[],errors=[];
  await context.route('**/*',route=>{
   const u=new URL(route.request().url());if(u.origin!==origin){external.push(u.origin);return route.abort()}
   if(u.pathname==='/')return route.fulfill({json:{status:'synthetic ready'}});
   if(u.pathname==='/api/classroom/session')return route.fulfill({json:{session_token:'synthetic-avatar-vad-session'}});
   if(u.pathname==='/api/classroom/chat'){questions.push(route.request().postDataJSON().message);return route.fulfill({json:{reply:answer}})}
   if(u.pathname==='/api/classroom/speech'){
    const text=route.request().postDataJSON().text;requests.push(text);
    return text===original?route.fulfill({headers:{'Content-Type':'audio/L16','X-Robo-Mouth-Cues':cues},body:pcm}):
      route.fulfill({headers:{'Content-Type':'audio/L16'},body:Buffer.alloc(48000)});
   }
   if(u.pathname.startsWith('/api/'))return route.fulfill({status:503,json:{detail:'Not used'}});
   return route.continue();
  });
  await context.addInitScript(()=>{
   window.__qaTracks=[];const get=navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
   if(get)navigator.mediaDevices.getUserMedia=async options=>{const stream=await get(options);window.__qaTracks.push(...stream.getAudioTracks());return stream};
  });
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/classroom/index.html');
  const privacy=page.getByRole('button',{name:'Essential only',exact:true});if(await privacy.isVisible())await privacy.click();
  await page.evaluate(async step=>{
   window.eval(`(()=>{
    learnerNickname.value='Synthetic QA';learnerCode.value='TEST-AVATAR-VAD';enterClassroomView();
    canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');lessonChoreography.enabled=false;
    startLessonDirector('Equation lesson',1,['Introduction',${JSON.stringify(step)},'Check']);
    handsFree.enabled=true;handsFree.listening=true;handsFree.recognition={start(){},stop(){}};
    handsFreeAutoResume.checked=true;
   })()`);
   const node=document.createElement('div');node.id='qa-avatar';node.style.cssText='position:fixed;top:0;right:0;width:180px;height:180px;pointer-events:none';document.body.append(node);
   const {mountClassroomAvatar}=await import('/labs/free-avatar/dist/classroom-preview.js');
   window.__unmountAvatar=await mountClassroomAvatar(node);
   window.__qaCandidates=[];
  },original);
  assert.equal(await page.locator('#qa-avatar canvas').count(),1);
  await page.locator('#readAnswer').click();
  await page.waitForFunction(()=>window.eval('teacherStreamComplete&&activeMathsNarration&&teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start>.15'),null,{timeout:10000});
  // Actual VAD worker and AudioWorklet produce interruption candidate from
  // Chrome's fake microphone source. Browser's real echo-cancellation setting
  // is checked, but no physical speaker-to-microphone echo is tested here.
  await page.evaluate(async()=>{
   const {mountClassroomVad}=await import('/labs/free-avatar/dist/classroom-vad-preview.js');
   window.__stopVad=await mountClassroomVad({
    allowNaturalPause:true,headphonesConfirmed:true,
    base:new URL('/labs/free-avatar/dist/vad-assets/',location.origin).href,
    onEvent:data=>{if(data.event==='start')window.__qaCandidates.push(data.probability)}
   });
  });
  await page.waitForFunction(()=>window.eval("teacherSpeechPaused&&teacherAudioContext.state==='suspended'"),null,{timeout:7000});
  assert.ok(await page.evaluate(()=>window.__qaCandidates.length>0));
  const offsetBefore=await page.evaluate(()=>window.eval('teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start'));
  // STT transcript is supplied synthetically; no real speech-recognition service.
  await page.evaluate(()=>window.eval("handleHandsFreePhrase('Why add two to both sides?',.99)"));
  await page.waitForFunction(a=>document.querySelector('#canvasAnswer').textContent.trim()===a,answer,{timeout:12000});
  await page.waitForFunction(a=>document.querySelector('#canvasAnswer').textContent.trim()===a,original,{timeout:12000});
  await page.waitForFunction(()=>window.eval('activeMathsNarration?.chunks[0]?.offset>0&&teacherPanel.classList.contains("speaking")'),null,{timeout:5000});
  const offset=await page.evaluate(()=>window.eval('activeMathsNarration.chunks[0].offset'));
  assert.ok(Math.abs(offset-offsetBefore)<.05);assert.deepEqual(requests,[original,answer]);assert.equal(questions.length,1);
  await page.waitForFunction(()=>window.__qaTracks.length&&window.__qaTracks.every(t=>t.readyState==='ended'),null,{timeout:5000});
  await page.evaluate(()=>window.__unmountAvatar());
  assert.equal(await page.locator('#qa-avatar canvas').count(),0);
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  console.log(JSON.stringify({combined:'PASS',actualLocalVadCandidates:await page.evaluate(()=>window.__qaCandidates.length),resumedOffset:offset,noNarrationRegeneration:true,avatarUnmounted:true,micReleased:true,externalRequests:0}));
  await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
