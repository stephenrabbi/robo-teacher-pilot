/* Adult-only test transport; credentials are never stored or put in URLs. */
(function(root){
  "use strict";
  async function connect(secret, onStatus=()=>{}, video=null){
    const Context=root.AudioContext||root.webkitAudioContext;
    const context=new Context({sampleRate:24000});
    await context.resume();
    const ws=new WebSocket((location.protocol==="https:"?"wss:":"ws:")+"//"+location.host+"/api/live-voice-test"+(video?"?mode=video":""));
    ws.binaryType="arraybuffer";
    let phase="connecting", capture=null, next=0, timer, stopped=false;
    const sources=new Set();
    let parts=[], bytes=0, url=null, remoteClosed=false;
    function clearVideo(){if(video){video.pause();video.removeAttribute("src");video.load();}if(url)URL.revokeObjectURL(url);url=null;parts=[];bytes=0;}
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
      ws.onerror=()=>{reject(new Error("Connection failed"));close();};
      ws.onclose=event=>{if(video && event.code===1000 && phase==="speaking"){remoteClosed=true;return;}reject(new Error("Connection closed"));onStatus("closed");if(event.code===1000 && sources.size){phase="closed";timer=setTimeout(close, Math.max(0,(next-context.currentTime)*1000)+100);}else close();};
      ws.onmessage=event=>{
        if(typeof event.data==="string"){
          const message=JSON.parse(event.data);
          if(message.type==="ready"){clearTimeout(timer);phase="ready";resolve();onStatus(phase);}
          if(message.type==="turn_complete" && video){if(!bytes){onStatus("No video received");close();return;}url=URL.createObjectURL(new Blob(parts,{type:"video/mp4"}));parts=[];bytes=0;video.src=url;phase="speaking";onStatus(phase);video.onended=()=>{if(remoteClosed){onStatus("closed");return;}phase="ready";onStatus(phase);};video.onerror=()=>{onStatus("Video playback failed");close();};video.play().catch(()=>onStatus("Press play on the video"));return;}
          if(message.type==="turn_complete"){phase="draining"; const wait=()=>{if(stopped||phase!=="draining")return;if(sources.size){setTimeout(wait,80);return;}phase="ready";onStatus(phase);};wait();}
          return;
        }
        if(video){bytes+=event.data.byteLength;if(bytes>16000000){close();return;}parts.push(event.data);return;}
        if(phase==="thinking"){phase="speaking";onStatus(phase);}
        const view=new DataView(event.data);
        if(view.byteLength%2)return;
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
      phase="starting";if(video)clearVideo();
      try{
        capture=await root.RoboLiveMicCapture.startCapture(pcm=>{
          if(phase==="recording" && ws.readyState===WebSocket.OPEN){
            if(ws.bufferedAmount>65536){close();return;}
            ws.send(pcm);
          }
        });
        if(stopped){await capture.stop();return;}
        ws.send("start");phase="recording";onStatus(phase);
        timer=setTimeout(()=>{end().catch(()=>close());},14000);
      }catch(e){phase="ready";throw e;}
    }
    async function end(){
      if(phase!=="recording")return;
      clearTimeout(timer);phase="thinking";
      await capture.stop();capture=null;
      if(!stopped){ws.send("end");onStatus(phase);}
    }
    return {start,end,close};
  }
  root.RoboLiveVoiceTransport={connect};
})(window);
