"""Build a transparent offline pitch rehearsal; no network or microphone."""
import base64
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
video = (ROOT / "live_preview/neural-fractions.mp4.b64").read_text().strip()
raw = base64.b64decode(video, validate=True)
if len(raw) < 100 or raw[4:8] != b"ftyp":
    raise ValueError("Expected MP4 lesson")
html = """<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Robo-Teacher | Offline demonstration</title>
<style>body{font:17px system-ui;background:#edf2f5;color:#183647;margin:0}main{max-width:1040px;margin:auto;padding:24px}header{border-bottom:1px solid #b9cdd3;padding-bottom:15px}h1{margin:8px 0}small{color:#425e6b}.layout{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:20px 0}section{background:white;padding:18px;border-radius:14px}video{width:100%;background:#173747;border-radius:10px}button{font:inherit;padding:12px;background:#12665f;color:white;border:0;border-radius:8px;margin:4px}button:disabled{opacity:.45}svg{width:100%}#eq{font-size:28px;text-align:center;color:#12665f}#notice{font-weight:600}@media(max-width:760px){.layout{grid-template-columns:1fr}}</style>
<main><header><strong>Robo-Teacher · EarlyOn-Tech Brainery</strong><p>OFFLINE BACKUP — prerecorded lesson and simulated interaction, not live AI.</p></header><h1>Equivalent fractions</h1><div class="layout"><section><h2>Neural teacher</h2><video id="lesson" controls playsinline preload="metadata" src="data:video/mp4;base64,VIDEO_DATA"></video><p id="notice" role="status">Play the recorded lesson.</p></section><section><h2>Interactive whiteboard</h2><svg id="board" viewBox="0 0 320 138" role="img"></svg><p id="eq"></p><p id="explanation">Same whole, same shaded amount.</p></section></div><button id="ask">Simulate question</button><button id="resume" disabled>Resume original lesson</button><p><small>No internet, microphone, cloud service or live avatar generation is used by this backup. The sample answer is scripted.</small></p></main>
<script>
const $=id=>document.getElementById(id),lesson=$('lesson');let saved=null;
function draw(n,d){const rows=[1,2,3].map(k=>[n*k,d*k]);const eq=rows.map(r=>r.join('/')).join(' = ');$('eq').textContent=eq;$('board').setAttribute('aria-label',eq);$('board').replaceChildren();function node(tag,attrs,text){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;$('board').append(e);}rows.forEach(([a,b],i)=>{for(let j=0;j<b;j++)node('rect',{x:12+j*216/b,y:8+i*44,width:216/b,height:30,fill:j<a?'#64c9b6':'#fff',stroke:'#183647'});node('text',{x:248,y:29+i*44,fill:'#183647'},a+'/'+b);});}
draw(1,2);
$('ask').onclick=()=>{if(saved)return;saved={time:lesson.currentTime,playing:!lesson.paused&&!lesson.ended};lesson.pause();draw(2,3);$('notice').textContent='Simulated question: Why is two-thirds equivalent to four-sixths?';$('explanation').textContent='Scripted answer: Divide each third into two equal parts. Two shaded thirds become four shaded sixths. The shaded amount does not change.';$('ask').disabled=true;$('resume').disabled=false;};
$('resume').onclick=()=>{if(!saved)return;const s=saved;saved=null;lesson.currentTime=s.time;draw(1,2);$('notice').textContent='Original lesson position and diagram restored.';$('explanation').textContent='Same whole, same shaded amount.';$('ask').disabled=false;$('resume').disabled=true;if(s.playing)lesson.play().catch(()=>{$('notice').textContent='Original lesson restored. Press play to continue.';});};
lesson.addEventListener('play',()=>{if(saved)lesson.pause();});
</script></html>"""
out = Path(sys.argv[1]) if len(sys.argv)>1 else ROOT / "dist/robo-teacher-offline.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html.replace("VIDEO_DATA", video), encoding="utf-8")
print(f"Offline backup built: {out.name}, {out.stat().st_size} bytes")
