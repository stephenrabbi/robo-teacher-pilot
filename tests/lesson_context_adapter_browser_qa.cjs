// Developer-only integration probe against existing classroom director, synthetic data.
// The adapter is not automatically loaded in production and does not replace the director.
const {chromium}=require('playwright');const assert=require('node:assert/strict');
const origin=process.env.ROBO_LAB_ORIGIN||'http://127.0.0.1:8767';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.ROBO_CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844}}),external=[],errors=[];
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==origin){external.push(u.origin);return r.abort()}
 if(u.pathname==='/')return r.fulfill({json:{status:'synthetic ready'}});if(u.pathname==='/api/classroom/session')return r.fulfill({json:{session_token:'synthetic-context-qa'}});
 if(u.pathname.startsWith('/api/'))return r.fulfill({status:503,json:{detail:'Not used'}});return r.continue()});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(origin+'/classroom/index.html');
 const privacy=page.getByRole('button',{name:'Essential only',exact:true});if(await privacy.isVisible())await privacy.click();
 const evidence=await page.evaluate(async()=>{
  window.eval("(()=>{learnerNickname.value='Synthetic QA';learnerCode.value='TEST-CONTEXT';enterClassroomView();lessonChoreography.enabled=false;startLessonDirector('Observe\\nExplain\\nCheck',1,['Observe','Explain','Check'])})()");
  const actual=window.eval('currentLesson'),original=JSON.stringify(actual);
  const {createConversationFromDirector}=await import('/classroom/lesson-context-adapter.mjs');
  const session=createConversationFromDirector({id:'synthetic',level:'JSS2',subject:'Basic Science',topic:'Observation',lesson:actual});
  const checkpoint=session.interrupt(),answer=session.ask(checkpoint,'Explain this step'),resumed=session.resume(checkpoint);
  return {index:resumed.position,board:resumed.step.board,answer:answer.text,originalUnchanged:original===JSON.stringify(window.eval('currentLesson'))};
 });
 assert.deepEqual(evidence,{index:1,board:'Explain',answer:'Explain',originalUnchanged:true});assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log(JSON.stringify({directorSnapshot:'PASS',...evidence,externalRequests:0}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
