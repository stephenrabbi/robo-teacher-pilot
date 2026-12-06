import {useEffect,useRef,useState} from "react";
import {Player,type PlayerRef} from "@remotion/player";
import {EquivalentFractions,lessonSteps} from "./Composition";

const FPS=30, DURATION=1680;
export function PlayerApp(){
 const player=useRef<PlayerRef>(null);
 const [frame,setFrame]=useState(0);
 const [playing,setPlaying]=useState(false);
 const [error,setError]=useState("");
 const [checkpoint,setCheckpoint]=useState<number|null>(null);
 useEffect(()=>{
   const p=player.current;if(!p)return;
   const sync=()=>setFrame(p.getCurrentFrame());
   const play=()=>setPlaying(true);
   const pause=()=>{setPlaying(false);sync();};
   const fail=()=>{setError("Playback failed. Try replaying the lesson.");pause();};
   p.addEventListener("timeupdate",sync);p.addEventListener("seeked",sync);
   p.addEventListener("play",play);p.addEventListener("pause",pause);p.addEventListener("ended",pause);p.addEventListener("error",fail);
   return ()=>{p.removeEventListener("timeupdate",sync);p.removeEventListener("seeked",sync);p.removeEventListener("play",play);p.removeEventListener("pause",pause);p.removeEventListener("ended",pause);p.removeEventListener("error",fail);};
 },[]);
 const step=lessonSteps.find(s=>frame/FPS>=s.start&&frame/FPS<s.end)??lessonSteps[4];
 function jump(target:number){const safe=Math.max(0,Math.min(DURATION-1,Math.round(target)));player.current?.seekTo(safe);setFrame(safe);}
 return <main style={{maxWidth:960,margin:"24px auto",padding:16,fontFamily:"Arial,sans-serif",color:"#163541"}}>
 <h1>Robo-Teacher · Equivalent fractions</h1><p>Evaluation lesson · narrated diagrams</p>
 <Player ref={player} component={EquivalentFractions} durationInFrames={DURATION} fps={FPS} compositionWidth={1280} compositionHeight={720} controls style={{width:"100%",borderRadius:12}}/>
 <p role="status">{step.title} · {Math.floor(frame/FPS)} / 56 seconds</p>
 {error&&<p role="alert">{error}</p>}
 <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
 <button onClick={()=>{setError("");if(playing)player.current?.pause();else player.current?.play();}}>{playing?"Pause":"Play / resume"}</button>
 <button onClick={()=>{player.current?.pause();jump(0);setCheckpoint(null);setError("");}}>Replay from beginning</button>
 <button onClick={()=>{player.current?.pause();jump(step.start*FPS);}}>Replay this step</button>
 <button onClick={()=>{const p=player.current;if(!p)return;p.pause();setCheckpoint(p.getCurrentFrame());}}>Save pause point</button>
 <button disabled={checkpoint===null} onClick={()=>{if(checkpoint!==null){jump(checkpoint);player.current?.play();}}}>Resume saved point</button>
 </div>
 <label style={{display:"block",marginTop:20}}>Jump to lesson step
 <select value={step.title} onChange={e=>{const selected=lessonSteps.find(s=>s.title===e.target.value);if(selected){player.current?.pause();jump(selected.start*FPS);}}}>
 {lessonSteps.map(s=><option key={s.title}>{s.title}</option>)}</select></label>
 </main>;
}
