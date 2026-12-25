// Private browser acceptance: no real learners or network other than localhost.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}}),external=[],errors=[];
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/labs/free-avatar/dist/curriculum.html');
 await page.locator('#subject-filter').selectOption('english');await page.locator('#term-filter').selectOption('First Term');
 assert.equal(await page.locator('[data-subject=english] a[href^="./universal.html"]').count(),2);
 await page.getByRole('link',{name:/Practise this term/}).click();await page.waitForFunction(()=>!document.querySelector('#quiz').hidden);
 assert.match(await page.locator('#quiz-progress').textContent(),/Question 1 of 4/);
 assert.equal(await page.locator('#check-answer').isDisabled(),true);assert.equal(await page.locator('#quiz-feedback').isVisible(),false);
 await page.locator('#quiz-options input').nth(0).check();await page.locator('#check-answer').click();
 assert.match(await page.locator('#quiz-feedback').textContent(),/Not quite/);
 assert.equal(await page.locator('#quiz-options input').nth(0).isDisabled(),true);
 await page.locator('#next-question').click();
 for(const index of [1,0,3]){await page.locator('#quiz-options input').nth(index).check();await page.locator('#check-answer').click();await page.locator('#next-question').click()}
 assert.match(await page.locator('#quiz-score').textContent(),/3 of 4 correct/);
 await page.locator('#retry-missed').click();assert.match(await page.locator('#quiz-progress').textContent(),/Question 1 of 1/);
 await page.locator('#quiz-options input').nth(2).check();await page.locator('#check-answer').click();await page.locator('#next-question').click();assert.match(await page.locator('#quiz-score').textContent(),/1 of 1 correct/);
 await page.reload();assert.match(await page.locator('#quiz-progress').textContent(),/Question 1 of 4/);
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log(JSON.stringify({termFilter:true,quizMarking:true,missedRetry:true,reloadClears:true,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
