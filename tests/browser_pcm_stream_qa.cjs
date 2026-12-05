// Test real app PCM stream decoder using locally generated synthetic audio.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { gunzipSync } = require('node:zlib');
(async () => {
  const browser = await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:8765/classroom/index.html',{waitUntil:'domcontentloaded'});
    await page.locator('#classroom').evaluate(el => { document.querySelector('#welcome')?.classList.add('hidden'); el.classList.remove('hidden'); });
    await page.evaluate(() => {const el=document.getElementById('privacyConsentBanner'); if(el)el.style.display='none';});
    const result = await page.evaluate(async () => {
      const bytes=new Uint8Array(24000*8), view=new DataView(bytes.buffer);
      for(let i=0;i<24000*4;i++){
        if(i>=24000*1.4&&i<24000*2.4)continue;
        view.setInt16(i*2,Math.round(7000*Math.sin(2*Math.PI*220*i/24000)),true);
      }
      window.__syntheticPcmChunks=[bytes.slice(0,1001),bytes.slice(1001,21007),bytes.slice(21007)];
      return await window.eval(`(async()=>{
        teacherSpeechRequest+=1;
        teacherStreamComplete=false;
        teacherSpeechPaused=false;
        await prepareTeacherAudio();
        const id=teacherSpeechRequest;
        const response=new Response(new ReadableStream({
          start(controller){
            for(const chunk of window.__syntheticPcmChunks)controller.enqueue(chunk);
            controller.close();
          }
        }));
        await playPcmStream(response,id);
        return {sampleRate:teacherAudioContext.sampleRate,
          completed:teacherStreamComplete,
          activeAudioSources:teacherAudioSources.size};
      })()`);
    });
    console.log('Robo-Teacher PCM stream:',JSON.stringify(result));
    assert.equal(result.sampleRate,24000);
    assert.equal(result.completed,true);
    const mouth=()=>page.locator('#teacherPanel').evaluate(el=>Number(el.style.getPropertyValue('--mouth-open')));
    await page.waitForFunction(()=>Number(document.getElementById('teacherPanel').style.getPropertyValue('--mouth-open'))>.15);
    const speakingOverlay = page.locator('#teacherPanel .avatar-head-speaking');
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await speakingOverlay.evaluate(el => getComputedStyle(el).opacity), '0');
    await page.emulateMedia({reducedMotion:'no-preference'});
    // Test the real app's Read Answer handler against the actual Web Audio context.
    await page.locator('#readAnswer').click();
    const paused = await page.evaluate(() => window.eval(`({
      paused: teacherSpeechPaused,
      state: teacherAudioContext.state,
      label: readAnswerButton.getAttribute('aria-label'),
      currentTime: teacherAudioContext.currentTime
    })`));
    assert.equal(paused.paused, true);
    assert.equal(paused.state, 'suspended');
    assert.equal(paused.label, 'Continue reading the answer');
    assert.equal(await mouth(),0);
    await page.waitForTimeout(150);
    const whilePaused = await page.evaluate(() => window.eval('teacherAudioContext.currentTime'));
    assert(Math.abs(whilePaused - paused.currentTime) < 0.01, 'Audio advanced while paused');
    await page.locator('#readAnswer').click();
    await page.waitForFunction(() => window.eval('teacherSpeechPaused === false'), {timeout:3000});
    const resumed = await page.evaluate(() => window.eval(`({
      paused: teacherSpeechPaused,
      state: teacherAudioContext.state,
      label: readAnswerButton.getAttribute('aria-label')
    })`));
    assert.equal(resumed.paused, false);
    assert.equal(resumed.state, 'running');
    assert.equal(resumed.label, 'Pause reading the answer');
    await page.waitForFunction(()=>Number(document.getElementById('teacherPanel').style.getPropertyValue('--mouth-open'))>.15);
    await page.waitForFunction(()=>window.eval('teacherAudioContext.currentTime>1.85'));
    assert.equal(await mouth(),0,'The Maths avatar should close its mouth during silence');
    await page.waitForFunction(()=>Number(document.getElementById('teacherPanel').style.getPropertyValue('--mouth-open'))>.15);
    console.log('App PCM stream Read Answer Pause/Continue and avatar motion on real Web Audio: PASS');
    // Exercise the classroom question and resume handlers with real Web Audio
    // and deterministic responses. The recognition transcript is synthetic.
    const originalStep='Add two to both sides of the equation.';
    const followUp='Adding the same number keeps both sides equal.';
    const recordings=join(__dirname,'..','classroom_narration');
    const preparedAudio=gunzipSync(readFileSync(join(recordings,'add-two-both-sides.pcm.gz')));
    const preparedCues=JSON.parse(readFileSync(join(recordings,'add-two-both-sides.cues.json'),'utf8'));
    const duration=preparedAudio.length/(24000*2);
    const extraPreparedSteps=new Map([
      ['Solve x − 2 = 5. The goal is to get x on its own.','simple-equations-intro'],
      ['Simplify to get x = 7. Check : 7 − 2 = 5.','simple-equations-check'],
    ]);
    const speechRequests=[];
    let omitTimedCues=false;
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.origin!=='http://127.0.0.1:8765')return route.abort();
      if(url.pathname==='/')return route.fulfill({json:{status:'ready'}});
      if(url.pathname==='/api/classroom/session')return route.fulfill({json:{session_token:'synthetic-narration-session'}});
      if(url.pathname==='/api/classroom/chat')return route.fulfill({json:{reply:followUp}});
      if(url.pathname==='/api/classroom/speech'){
        const {text,mouth_cues}=route.request().postDataJSON();
        speechRequests.push(text);
        const headers={'Content-Type':'audio/L16'};
        if(text===originalStep&&mouth_cues){
          if(!omitTimedCues)headers['X-Robo-Mouth-Cues']=JSON.stringify(preparedCues);
          return route.fulfill({headers,body:preparedAudio});
        }
        const stem=extraPreparedSteps.get(text);
        if(stem&&mouth_cues){
          headers['X-Robo-Mouth-Cues']=readFileSync(join(recordings,stem+'.cues.json'),'utf8').trim();
          return route.fulfill({headers,body:gunzipSync(readFileSync(join(recordings,stem+'.pcm.gz')))});
        }
        return route.fulfill({headers,body:Buffer.alloc(24000)});
      }
      return route.continue();
    });
    await page.evaluate(()=>window.eval(`(()=>{
      stopTeacherAudio();
      learnerNickname.value='Synthetic Narration QA';
      learnerCode.value='TEST-NARRATION-QA';
      enterClassroomView();
      lessonChoreography.enabled=false;
      handsFree.enabled=true;
    })()`));
    await page.locator('#simpleEquationsExample').press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'canvasAnswer');
    assert.equal(await page.locator('#lessonStepLabel').innerText(),'Step 1 of 3');
    await page.waitForFunction(()=>window.eval(
      'mathsMouthImages.size===6 && Array.from(mathsMouthImages.values()).every(image=>image.naturalWidth>0)'
    ));
    assert.deepEqual(speechRequests,[]);
    await page.locator('#nextLessonStep').click();
    assert.equal(await page.locator('#canvasAnswer').innerText(),originalStep);
    const originalStepLabel=await page.locator('#lessonStepLabel').innerText();
    await page.locator('#readAnswer').click();
    await page.waitForFunction(()=>window.eval(
      'teacherStreamComplete && activeMathsNarration && teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start>.2'
    ));
    assert.equal(await page.locator('#canvasWork').evaluate(el=>el.classList.contains('teacher-pointing-step')),true,
      'Speaking a Maths lesson should point to its current step');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-teaching-gesture'),'pointing');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-gesture-topic'),'calculation');
    // Check graph/shape gestures while narration is active, without changing
    // the saved PCM offset or the original worked-step content.
    await page.evaluate(()=>window.eval(`(()=>{
      window.__qaMathsTopic=currentLesson.text;
      currentLesson.text='Plot the coordinate on the graph';
      syncMathsStepPointing();
    })()`));
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-gesture-topic'),'graph');
    assert.equal(await page.locator('#teacherPanel .presenter-arm').evaluate(el=>getComputedStyle(el).animationName),'presenter-graph-gesture');
    await page.evaluate(()=>window.eval(`(()=>{
      currentLesson.text='Draw a triangle and measure the angle';
      syncMathsStepPointing();
    })()`));
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-gesture-topic'),'geometry');
    assert.equal(await page.locator('#teacherPanel .presenter-arm').evaluate(el=>getComputedStyle(el).animationName),'presenter-shape-gesture');
    await page.evaluate(()=>window.eval(`(()=>{
      currentLesson.text=window.__qaMathsTopic;
      syncMathsStepPointing();
    })()`));
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-gesture-topic'),'calculation');
    assert.equal(await page.locator('#teacherPanel .teacher-presenting-pose').isVisible(),true,
      'The presenting arm should appear alongside the speaking portrait');
    assert.equal(await page.locator('#teacherPanel .teacher-portrait').isVisible(),true,
      'The lip-synchronised portrait must remain visible during the gesture');
    await page.waitForFunction(()=>{
      const cue=document.getElementById('teacherPanel').dataset.mouthCue;
      return cue&&cue!=='X';
    });
    assert.equal(await page.locator('#teacherPanel .maths-mouth-cue').isVisible(),true);
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.locator('#teacherPanel .maths-mouth-cue').isVisible(),false);
    assert.equal(await page.locator('#teacherPanel .avatar-head-motion:not(.avatar-head-speaking)').isVisible(),true);
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.equal(await page.locator('#teacherPanel .maths-mouth-cue').isVisible(),true);
    await page.evaluate(()=>window.eval(`handsFreeBargeIn([{transcript:'Robo-Teacher, why do we add to both sides?'}])`));
    await page.waitForFunction(()=>window.eval('teacherSpeechPaused && teacherAudioContext.state==="suspended"'));
    assert.equal(await page.locator('#canvasWork').evaluate(el=>el.classList.contains('teacher-pointing-step')),false,
      'Interruption must clear the current-step pointing cue');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-teaching-gesture'),'idle');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-gesture-topic'),'idle');
    assert.equal(await page.locator('#teacherPanel .teacher-presenting-pose').isVisible(),false,
      'The animated arm must disappear on interruption');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-mouth-cue'),null);
    await page.evaluate(()=>window.eval(`handleHandsFreePhrase('Robo-Teacher, why do we add to both sides?',.99)`));
    await page.waitForFunction(()=>window.eval('Boolean(handsFree.resumeOffer)'));
    const offset=await page.evaluate(()=>window.eval(
      'mathsNarrationCheckpoints.get(handsFree.resumeOffer.interruptedLesson).chunks[0].offset'
    ));
    assert.ok(offset>.2&&offset<duration,'Expected an interruption inside the original narration');
    // The resume offer is created before the asynchronous follow-up finishes.
    // Wait for the answer to render rather than racing its network response.
    await page.waitForFunction(expected =>
      document.querySelector('#canvasAnswer')?.textContent.trim() === expected, followUp);
    assert.equal(await page.locator('#canvasAnswer').innerText(), followUp);
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-mouth-cue'), null,
      'A follow-up answer without a cue track must not reuse the saved lesson cues');
    // The learner may hide the teacher during a follow-up. Resuming Maths
    // should reveal the speaking portrait without resetting the PCM offset.
    await page.evaluate(()=>window.eval('setTeacherPanelMinimized(true)'));
    assert.equal(await page.locator('#teacherPanel').evaluate(el=>el.classList.contains('minimized')),true);
    await page.evaluate(()=>window.eval("handleHandsFreePhrase('Continue',.99)"));
    await page.waitForFunction(()=>window.eval(
      'activeMathsNarration?.chunks[0]?.offset>0 && teacherPanel.classList.contains("speaking")'
    ));
    assert.equal(await page.evaluate(()=>window.eval('activeMathsNarration.chunks[0].offset')),offset);
    assert.equal(await page.locator('#canvasAnswer').innerText(),originalStep);
    assert.equal(await page.locator('#lessonStepLabel').innerText(),originalStepLabel);
    assert.equal(await page.locator('#teacherPanel').evaluate(el=>el.classList.contains('minimized')),false,
      'Returning to a spoken Maths lesson should reopen the teacher portrait');
    assert.equal(await page.locator('#teacherPanel .teacher-portrait').isVisible(),true);
    assert.equal(await page.locator('#canvasWork').evaluate(el=>el.classList.contains('teacher-pointing-step')),true,
      'Returning to Maths narration must restore the step pointer');
    assert.equal(await page.locator('#teacherPanel').getAttribute('data-teaching-gesture'),'pointing');
    assert.equal(await page.locator('#teacherPanel .teacher-presenting-pose').isVisible(),true,
      'The presenting arm returns after narration resumes');
    await page.waitForFunction(cues=>window.eval(`(()=>{
      const chunk=activeMathsNarration?.chunks[0];
      if(!chunk)return false;
      const time=chunk.timeline+chunk.offset+teacherAudioContext.currentTime-chunk.start;
      const expected=${JSON.stringify(cues)}.find(cue=>cue.start+.05<time&&time<cue.end-.05);
      return expected&&expected.value!=='X'&&teacherPanel.dataset.mouthCue===expected.value;
    })()`),preparedCues);
    assert.deepEqual(speechRequests,[originalStep,followUp]);
    console.log('Maths narration resumed at the saved audio offset without another speech request: PASS');
    // A dynamically generated Maths explanation may have no phoneme timing track.
    // It must still animate from audio energy and resume from saved PCM samples.
    omitTimedCues=true;
    await page.evaluate(()=>window.eval('stopTeacherAudio()'));
    // This resets test state after the first example; the example shortcut is
    // hidden while a lesson is open, so dispatch its handler directly in QA.
    await page.evaluate(()=>document.getElementById('simpleEquationsExample').click());
    await page.locator('#nextLessonStep').click();
    assert.equal(await page.locator('#canvasAnswer').innerText(),originalStep);
    // Simulate the first dynamic Maths lesson, without the shortcut's preload.
    await page.evaluate(()=>window.eval('mathsMouthImages.clear()'));
    assert.equal(await page.evaluate(()=>window.eval('mathsMouthImages.size')),0);
    await page.locator('#readAnswer').click();
    await page.waitForFunction(()=>window.eval(
      'mathsMouthImages.size===6 && Array.from(mathsMouthImages.values()).every(image=>image.naturalWidth>0)'
    ));
    await page.waitForFunction(()=>window.eval(
      'teacherStreamComplete && activeMathsNarration && activeMathsNarration.chunks.length>0'
    ));
    assert.equal(await page.evaluate(()=>window.eval('activeMathsNarration.cues')),null);
    await page.waitForFunction(()=>{
      const panel=document.getElementById('teacherPanel');
      return ['F','C'].includes(panel.dataset.mouthCue)&&Number(panel.style.getPropertyValue('--mouth-open'))>.07;
    });
    assert.equal(await page.locator('#teacherPanel .maths-mouth-cue').isVisible(),true,
      'Unscripted speech must animate an existing portrait pose');
    await page.evaluate(()=>window.eval(`handsFreeBargeIn([{transcript:'Robo-Teacher, why do we add to both sides?'}])`));
    await page.waitForFunction(()=>window.eval('teacherSpeechPaused && teacherAudioContext.state==="suspended"'));
    assert.equal(await mouth(),0,'Avatar mouth should close during interruption');
    await page.evaluate(()=>window.eval(`handleHandsFreePhrase('Robo-Teacher, why do we add to both sides?',.99)`));
    await page.waitForFunction(()=>window.eval('Boolean(handsFree.resumeOffer)'));
    const uncuedOffset=await page.evaluate(()=>window.eval(
      'mathsNarrationCheckpoints.get(handsFree.resumeOffer.interruptedLesson).chunks[0].offset'
    ));
    assert.ok(uncuedOffset>.2&&uncuedOffset<duration,'Save the uncued explanation playback position');
    await page.waitForFunction(expected=>
      document.querySelector('#canvasAnswer')?.textContent.trim()===expected,followUp);
    await page.evaluate(()=>window.eval("handleHandsFreePhrase('Continue',.99)"));
    await page.waitForFunction(()=>window.eval(
      'activeMathsNarration?.chunks[0]?.offset>0 && teacherPanel.classList.contains("speaking")'
    ));
    assert.equal(await page.evaluate(()=>window.eval('activeMathsNarration.chunks[0].offset')),uncuedOffset);
    await page.waitForFunction(()=>{
      const panel=document.getElementById('teacherPanel');
      return ['F','C'].includes(panel.dataset.mouthCue)&&Number(panel.style.getPropertyValue('--mouth-open'))>.07;
    });
    assert.equal(await page.locator('#teacherPanel .maths-mouth-cue').isVisible(),true,
      'Unscripted speech must animate an existing portrait pose');
    assert.deepEqual(speechRequests,[originalStep,followUp,originalStep,followUp],
      'Resuming uncued Maths audio must not request speech again');
    console.log('Maths uncued speech audio-energy animation and interruption/resume: PASS');
    await page.evaluate(()=>window.eval(`(async()=>{
      stopTeacherAudio();
      const closedContext=teacherAudioContext;
      await closedContext.close();
      const nextContext=await prepareTeacherAudio();
      if(nextContext===closedContext || teacherAudioAnalyser.context!==nextContext || teacherAudioGain.context!==nextContext){
        throw new Error('Replacement audio context did not get a new avatar audio graph');
      }
    })()`));
    await page.locator('#readAnswer').click();
    await page.waitForFunction(()=>
      Number(document.getElementById('teacherPanel').style.getPropertyValue('--mouth-open'))>.07
    );
    await page.waitForFunction(()=>window.eval('teacherStreamComplete && activeMathsNarration && teacherAudioContext.currentTime-activeMathsNarration.chunks[0].start>.2'));
    await page.locator('#readAnswer').click();
    await page.waitForFunction(()=>window.eval('teacherAudioContext.state==="suspended" && teacherSpeechPaused'));
    const requestsBeforeRecovery=speechRequests.length;
    await page.evaluate(()=>window.eval('teacherAudioContext.close()'));
    await page.locator('#readAnswer').click();
    await page.waitForFunction(()=>window.eval('teacherAudioContext.state==="running" && activeMathsNarration?.chunks[0]?.offset>.2'));
    assert.equal(await page.locator('#canvasAnswer').innerText(),originalStep);
    assert.equal(speechRequests.length,requestsBeforeRecovery,'Buffered Continue should reuse the recording');
    const verifyTimedStep=async expectedText=>{
      await page.locator('#readAnswer').click();
      await page.waitForFunction(()=>document.getElementById('teacherPanel').dataset.mouthCue==='B');
      assert.equal(speechRequests.at(-1),expectedText);
    };
    const [intro,check]=extraPreparedSteps.keys();
    await page.locator('#previousLessonStep').click();
    await verifyTimedStep(intro);
    await page.locator('#nextLessonStep').click();
    await page.locator('#nextLessonStep').click();
    await verifyTimedStep(check);
    console.log('All three Simple Equations steps play timed portrait cues: PASS');
    console.log('App PCM stream browser test: PASS');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1});
