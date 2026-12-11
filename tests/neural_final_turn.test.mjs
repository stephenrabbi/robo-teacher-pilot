import test from "node:test";
import assert from "node:assert/strict";
import {NeuralLessonVoiceBridge} from "../live_preview/neural_lesson_voice_bridge.mjs";
function fixture(){
 const video={currentSrc:"https://example.test/lesson.mp4",currentTime:12.75,duration:60,readyState:4,paused:false,ended:false,pause(){this.paused=true;},async play(){this.paused=false;}};
 const events=[];
 const transport={async start(){events.push("start");},async end(){events.push("end");}};
 const bridge=new NeuralLessonVoiceBridge(video,transport,p=>events.push(p));
 return {video,bridge,events};
}
test("final completed turn resumes original lesson at exact timestamp",async()=>{
 const {video,bridge}=fixture();
 assert.equal(await bridge.ask(),true);
 assert.equal(video.paused,true);
 await bridge.status("recording");
 assert.equal(await bridge.finish(),true);
 await bridge.status("speaking");
 assert.equal(video.paused,true);
 video.currentTime=19;
 assert.equal(await bridge.status("completed"),true);
 assert.equal(video.currentTime,12.75);
 assert.equal(video.paused,false);
});
test("disconnect during question does not unexpectedly resume lesson",async()=>{
 const {video,bridge}=fixture();
 await bridge.ask();
 await bridge.status("closed");
 assert.equal(await bridge.status("completed"),false);
 assert.equal(video.paused,true);
});
