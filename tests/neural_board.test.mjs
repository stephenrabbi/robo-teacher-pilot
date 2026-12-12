import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../live_preview/neural.html',import.meta.url),'utf8');
const js=readFileSync(new URL('../live_preview/neural-preview.mjs',import.meta.url),'utf8');
test('board shows equal shaded amounts beside the lesson',()=>{
 assert.match(html,/id="fraction-board"/);
 assert.equal((html.match(/width="108" height="30" fill="#64c9b6"/g)||[]).length,3);
 assert.match(html,/1\/2 = 2\/4 = 3\/6/);
 assert.match(html,/value="video" selected/);
});
test('board is persistent and describes live question phases',()=>{
 assert.match(html,/id="board-state" aria-live="polite"/);
 for(const phase of ['starting','recording','thinking','speaking','ready','completed','closed']) assert.ok(js.includes(phase+':'));
 assert.doesNotMatch(js,/fraction-board.*hidden/);
});

import {fractionRows,mountFractionBoard} from '../live_preview/fraction-board.mjs';
test('every supported proper fraction generates equivalent integer rows',()=>{
 for(let d=2;d<=4;d++)for(let n=1;n<d;n++){
  const rows=fractionRows(n,d);
  assert.equal(rows.length,3);
  rows.forEach((row,i)=>{
   assert.equal(row.numerator,n*(i+1));
   assert.equal(row.denominator,d*(i+1));
   assert.equal(row.numerator*d,row.denominator*n);
  });
 }
});
test('invalid fractions are rejected',()=>{
 for(const [n,d] of [[0,2],[2,2],[1,0],[1,5],[1.5,3],[NaN,2]])assert.throws(()=>fractionRows(n,d),RangeError);
});
test('interactive controls mount, update and reset without replacing lesson media',()=>{
 for(const id of ['board-numerator','board-denominator','board-diagram','board-equation','board-reset'])assert.ok(html.includes('id="'+id+'"'));
 assert.match(js,/mountFractionBoard\(/);
 assert.match(js,/board-reset.*dispatchEvent/);
 class Element{
  constructor(value=''){this.value=value;this.children=[];this.listeners={};this.attrs={};this.textContent='';}
  replaceChildren(){this.children=[];}
  append(child){this.children.push(child);}
  setAttribute(key,value){this.attrs[key]=value;}
  addEventListener(key,fn){this.listeners[key]=fn;}
 }
 const old=globalThis.document;
 globalThis.document={createElement:()=>new Element(),createElementNS:()=>new Element()};
 try{
  const numerator=new Element('1'),denominator=new Element('2'),diagram=new Element(),equation=new Element();
  const board=mountFractionBoard({numerator,denominator,diagram,equation});
  const checkpoint=board.snapshot();
  assert.deepEqual(checkpoint,{type:'fraction_board',numerator:1,denominator:2});
  assert.equal(board.apply({type:'fraction_board',numerator:2,denominator:3}),true);
  assert.equal(equation.textContent,'2/3 = 4/6 = 6/9');
  for(const invalid of [null,{type:'script',numerator:1,denominator:2},{type:'fraction_board',numerator:'1',denominator:2},{type:'fraction_board',numerator:4,denominator:3}])assert.equal(board.apply(invalid),false);
  assert.equal(equation.textContent,'2/3 = 4/6 = 6/9');
  board.apply(checkpoint);
  assert.equal(equation.textContent,'1/2 = 2/4 = 3/6');
  denominator.value='4';denominator.listeners.change();
  numerator.value='3';numerator.listeners.change();
  assert.equal(equation.textContent,'3/4 = 6/8 = 9/12');
  assert.equal(diagram.children.filter(x=>x.attrs.fill==='#64c9b6').length,18);
  denominator.value='2';denominator.listeners.change();
  assert.equal(numerator.value,'1');
  assert.equal(equation.textContent,'1/2 = 2/4 = 3/6');
 }finally{globalThis.document=old;}
});

test('unified stage retains both media elements and the board',()=>{
 const stage=html.slice(html.indexOf('class="teacher-stage"'),html.indexOf('id="fraction-board"'));
 assert.match(stage,/id="lesson"/);
 assert.match(stage,/id="answer-panel" hidden/);
 assert.match(stage,/id="answer-video"/);
 assert.match(js,/lesson\.hidden=showAnswer/);
 assert.match(js,/\$\('answer-panel'\)\.hidden=!showAnswer/);
 assert.match(js,/\$\('stage-mode'\)\.textContent=showAnswer\?'Live answer'/);
 assert.match(html,/video\[hidden\],section\[hidden\]\{display:none!important\}/);
});

test('lesson captures board before a question and restores it on every terminal phase',()=>{
 assert.match(js,/phase==='starting'&&!boardCheckpoint\)boardCheckpoint=board\.snapshot\(\)/);
 assert.match(js,/\['ready','completed','closed'\]\.includes\(phase\)&&boardCheckpoint\)\{board\.apply\(boardCheckpoint\);boardCheckpoint=null/);
});
