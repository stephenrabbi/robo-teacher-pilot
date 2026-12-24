// Real Web Audio and UI, local prerecorded narration, synthetic VAD/transcript,
// mocked HTTP replies only. No real learner, mic input, or cloud API.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {gunzipSync}=require('node:zlib');
const {join}=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const original='Add two to both sides of the equation.';
  const answer='Adding the same number keeps both sides equal.';
  const folder=join(__dirname,'..','classroom_narration');
  const clip=gunzipSync(readFileSync(join(folder,'add-two-both-sides.pcm.gz')));
  const cues=readFileSync(join(folder,'add-two-both-sides.cues.json'),'utf8').trim();
  const requests=[],questions=[];
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin!=='http://127.0.0.1:8765')return route.abort();
   if(url.pathname==='/')return route.fulfill({json:{status:'synthetic ready'}});
   if(url.pathname==='/api/classroom/session')return route.fulfill({json:{session_token:'synthetic-conversation-test'}});
   if(url.pathname==='/api/classroom/chat'){questions.push(route.request().postDataJSON().message);return route.fulfill({json:{reply:answer}})}
   if(url.pathname==='/api/classroom/speech'){
    const text=route.request().postDataJSON().text;requests.push(text);
    return text===original?route.fulfill({headers:{'Content-Type':'audio/L16','X-Robo-Mouth-Cues':cues},body:clip}):
     route.fulfill({headers:{'Content-Type':'audio/L16'},body:Buffer.alloc(48000)});
   }
   if(url.pathname.startsWith('/api/'))return route.fulfill({status:503,json:{detail:'Not used in this QA'}});
   return route.continue();
  });
  await page.goto('http://127.0.0.1:8765/classroom/index.html');
  const privacy=page.getByRole('button',{name:'Essential only',exact:true});if(await privacy.isVisible())await privacy.click();
  await page.evaluate((step)=>window.eval(`(()=>{
    learnerNickname.value='Synthetic QA';
    learnerCode.value='TEST-CONVERSATION';
    enterClassroomView();
    canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');
    lessonChoreography.enabled=false;
    startLessonDirector('Equation lesson',1,['Introduction',${JSON.stringify(step)},'Check']);
    handsFree.enabled=true;handsFree.listening=true;handsFree.recognition={start(){},stop(){}};
    handsFreeAutoResume.checked=true;
    window.RoboTeacherLocalVadTrial={allowNaturalPause:true,headphonesConfirmed:true,echoCancellation:true,stop(){delete window.RoboTeacherLocalVadTrial}};
  })()`),original);
  await page.locator('#readAnswer').click();
  await page.waitForFunction(()=>window.eval('teacherStreamComplete && activeMathsNarration && teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start>.2'),null,{timeout:15000});
  const paused=await page.evaluate(()=>window.eval("handleLocalVadCandidate(window.RoboTeacherLocalVadTrial,{event:'start',time:performance.now()})"));
  assert.equal(paused,true);
  await page.waitForFunction(()=>window.eval("teacherSpeechPaused&&teacherAudioContext.state==='suspended'"));
  const before=await page.evaluate(()=>window.eval('teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start'));
  await page.evaluate(()=>window.eval("handleHandsFreePhrase('Why add two to both sides?',.99)"));
  await page.waitForFunction(expected=>document.querySelector('#canvasAnswer').textContent.trim()===expected,answer,{timeout:15000});
  await page.waitForFunction(expected=>document.querySelector('#canvasAnswer').textContent.trim()===expected,original,{timeout:15000});
  await page.waitForFunction(()=>window.eval('activeMathsNarration?.chunks[0]?.offset>0 && teacherPanel.classList.contains("speaking")'),null,{timeout:10000});
  const result=await page.evaluate(()=>window.eval('({offset:activeMathsNarration.chunks[0].offset,index:currentLesson.index,history:lessonHistory.length,step:canvasAnswer.textContent})'));
  assert.ok(Math.abs(result.offset-before)<.05,`Saved offset ${result.offset} vs paused ${before}`);
  assert.equal(result.index,1);assert.equal(result.history,0);assert.equal(result.step,original);
  assert.deepEqual(requests,[original,answer]);assert.equal(questions.length,1);assert.match(questions[0],/Add two to both sides/);
  console.log('Real browser synthetic conversational cycle: PASS; original PCM offset',result.offset.toFixed(3),'s; no repeated narration request');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
