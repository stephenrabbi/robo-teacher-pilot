const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
  const errors=[], external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8767/'))external.push(r.url())});
  await page.goto('http://127.0.0.1:8767/school-library');
  await page.locator('#open').waitFor();await page.waitForFunction(()=>!document.getElementById('open').disabled);
  assert.match(await page.locator('#coverage').innerText(),/504 of 504/);
  await page.locator('#open').click();const board=await page.locator('#board').innerText();
  await page.locator('#interrupt').click();await page.locator('#question').fill('Explain this step');await page.locator('#ask-form button').click();
  assert.ok((await page.locator('#answer').innerText()).length>10);
  await page.locator('#resume').click();assert.equal(await page.locator('#board').innerText(),board);
  await page.locator('#practice').click();await page.locator('#options input').first().check();await page.locator('#submit').click();
  assert.match(await page.locator('#feedback').innerText(),/Correct|Not quite/);
  await page.locator('#quiz-close').click();assert.equal(await page.locator('#board').innerText(),board);
  await page.locator('#level').selectOption('SS3');await page.locator('#subject').selectOption('languages');await page.locator('#language').selectOption('Yoruba');
  await page.locator('#open').click();assert.match(await page.locator('#topic').innerText(),/Yoruba/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: mobile browser, selections, interruption, resume, assessment, language, no external requests or JS errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
