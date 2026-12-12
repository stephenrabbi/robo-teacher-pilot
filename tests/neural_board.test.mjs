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
