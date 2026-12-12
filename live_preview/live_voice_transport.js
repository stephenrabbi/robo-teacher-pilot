/* Adult-only test transport; credentials are never stored or put in URLs. */
(function(root){
  "use strict";
  async function connect(secret, onStatus=()=>{}, video=null, onBoard=()=>{},autoEnd=()=>false){
    const Context=root.AudioContext||root.webkitAudioContext;
    const context=new Context({sampleRate:24000});
    await context.resume();
    const ws=new WebSocket((location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/api/live-voice-test"+(video?"?mode=video":""));
    ws.binaryType="arraybuffer";
    let phase="connecting", capture=null, next=0, timer, stopped=false, finalTurn=false, completedTurns=0;
    const sources=new Set();
    let parts=[], bytes=0, url=null, remoteClosed=false;
    let media=null, buffer=null, queue=[], complete=false, fallback=false, started=false;
    const mime='video/mp4; codecs="avc1.42c01f, mp4a.40.2"';
    function releaseVideo(){if(url)URL.revokeObjectURL(url);url=null;media=null;buffer=null;queue=[];}
    function play(){if(!started){started=true;phase="speaking";onStatus(phase);video.play().catch(()=>onStatus("Press play on the video"));}}
    function fullVideo(){if(!complete)return;releaseVideo();url=URL.createObjectURL(new Blob(parts,{type:"video/mp4"}));video.src=url;started=false;play();}
    function failStream(){fallback=true;releaseVideo();if(complete)fullVideo();}
    function pump(){if(fallback||!buffer||buffer.updating)return;try{if(queue.length){buffer.appendBuffer(queue.shift());return;}if(complete && media.readyState==="open")media.endOfStream();if(buffer.buffered.length)play();}catch{failStream();}}
    function initStream(){if(!root.MediaSource||!MediaSource.isTypeSupported(mime)){fallback=true;return;}const current=new MediaSource();media=current;url=URL.createObjectURL(media);video.src=url;current.addEventListener("sourceopen",()=>{if(media!==current||fallback)return;try{buffer=current.addSourceBuffer(mime);buffer.addEventListener("updateend",()=>{if(media!==current)return;if(buffer.buffered.length)play();pump();});buffer.addEventListener("error",()=>{if(media===current)failStream();});pump();}catch{failStream();}},{once:true});}
    if(video){video.onended=()=>{if(!complete||stopped)return;if(remoteClosed||finalTurn){onStatus("completed");close();return;}phase="ready";onStatus(phase);};video.onerror=()=>{if(!fallback)failStream();else if(complete){onStatus("closed");close();}};}
    function clearVideo(){if(video){video.pause();video.removeAttribute("src");video.load();}releaseVideo();parts=[];bytes=0;complete=false;fallback=false;started=false;}
    const close=async()=>{
      if(stopped)return;
      stopped=true; phase="closed"; clearTimeout(timer);clearVideo();
      if(capture)await capture.stop();
      for(const source of sources){try{source.stop();}catch{}}
      ws.close(); await context.close().catch(()=>{});
    };
    const ready=new Promise((resolve,reject)=>{
      timer=setTimeout(()=>{reject(new Error("Connection timed out"));close();},10000);
      ws.onopen=()=>ws.send(secret);
      ws.onerror=()=>{if(stopped)return;reject(new Error("Connection failed"));onStatus("closed");close();};
      ws.onclose=event=>{if(stopped)return;if(video && event.code===1000 && complete){remoteClosed=true;if(video.ended){onStatus("completed");close();}return;}reject(new Error("Connection closed"));if(event.code===1000 && (sources.size||finalTurn)){phase="draining";const finish=()=>{if(stopped)return;if(sources.size){timer=setTimeout(finish,80);return;}onStatus("completed");close();};finish();}else{onStatus("closed");close();}};
      ws.onmessage=event=>{
        if(typeof event.data==="string"){
          let message;try{message=JSON.parse(event.data);}catch{onStatus("closed");close();return;}
          if(message.type==="fraction_board"){if(["thinking","speaking","flushing"].includes(phase))onBoard(message);return;}
          if(message.type==="ready"){clearTimeout(timer);phase="ready";resolve();onStatus(phase);}
          if(message.type==="turn_complete"){completedTurns++;finalTurn=completedTurns>=3;}
          if(message.type==="turn_complete" && video){if(!bytes){onStatus("closed");close();return;}complete=true;if(fallback)fullVideo();else pump();return;}
          if(message.type==="turn_complete"){phase="draining"; const wait=()=>{if(stopped||phase!=="draining")return;if(sources.size){setTimeout(wait,80);return;}if(finalTurn){onStatus("completed");close();return;}phase="ready";onStatus(phase);};wait();}
          return;
        }
        if(video){bytes+=event.data.byteLength;if(bytes>16000000){onStatus("closed");close();return;}parts.push(event.data);if(!fallback){queue.push(event.data);pump();}return;}
        if(phase==="thinking"){phase="speaking";onStatus(phase);}
        const view=new DataView(event.data);
        if(!view.byteLength||view.byteLength%2)return;
        const buffer=context.createBuffer(1,view.byteLength/2,24000);
        const floats=buffer.getChannelData(0);
        for(let i=0;i<floats.length;i++)floats[i]=view.getInt16(i*2,true)/32768;
        const source=context.createBufferSource();
        source.buffer=buffer;source.connect(context.destination);
        next=Math.max(next,context.currentTime+0.03);
        source.start(next);next+=buffer.duration;
        sources.add(source);source.onended=()=>sources.delete(source);
      };
    });
    await ready;
    async function start(){
      if(phase!=="ready"||sources.size)throw new Error("Wait for the teacher to finish");
      phase="starting";const detector=autoEnd()&&root.RoboSpeechEnd?root.RoboSpeechEnd.createSpeechEnd():null;if(video){clearVideo();initStream();}
      try{
        capture=await root.RoboLiveMicCapture.startCapture(pcm=>{
          if((phase==="recording"||phase==="flushing") && ws.readyState===WebSocket.OPEN){
            if(ws.bufferedAmount>65536){onStatus("closed");close();return;}
            ws.send(pcm);
            if(phase==='recording'&&detector?.push(pcm))end().catch(()=>{onStatus('closed');close();});
          }
        });
        if(stopped){await capture.stop();return;}
        ws.send("start");phase="recording";onStatus(phase);
        timer=setTimeout(()=>{end().catch(()=>close());},14000);
      }catch(e){phase="ready";throw e;}
    }
    async function end(){
      if(phase!=="recording")return;
      clearTimeout(timer);phase="flushing";onStatus("thinking");
      await capture.finish();capture=null;
      if(!stopped&&ws.readyState===WebSocket.OPEN){phase="thinking";ws.send("end");onStatus(phase);}
    }
    return {start,end,close};
  }
  root.RoboLiveVoiceTransport={connect};
})(window);
