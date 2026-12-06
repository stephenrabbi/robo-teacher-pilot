const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../dist');
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end();}
 const type={'.html':'text/html','.js':'application/javascript','.mp3':'audio/mpeg'}[path.extname(file)]||'application/octet-stream';
 res.setHeader('Content-Type',type);fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage();const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.getByRole('heading',{name:'Robo-Teacher · Equivalent fractions'}).waitFor();
  await page.getByRole('button',{name:'Play / resume',exact:true}).click();
  await page.waitForTimeout(1600);
  await page.getByRole('button',{name:'Pause',exact:true}).last().click();
  await page.getByRole('button',{name:'Save pause point'}).click();
  const saved=await page.getByRole('status').innerText();
  await page.getByRole('combobox').selectOption('Four eighths');
  await page.waitForTimeout(300);
  assert.match(await page.getByRole('status').innerText(),/Four eighths/);
  await page.getByRole('button',{name:'Resume saved point'}).click();
  await page.waitForTimeout(400);
  assert.match(await page.getByRole('status').innerText(),new RegExp(saved.split(' · ')[0]));
  await page.getByRole('button',{name:'Replay from beginning'}).click();
  assert.match(await page.getByRole('status').innerText(),/One half/);
  assert.equal(errors.length,0,errors.join('\n'));
  console.log('Player start, pause, seek, checkpoint restore, replay passed');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
