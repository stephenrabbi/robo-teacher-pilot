import {parseVisemeModel, type VisemeModel} from './vendor/talking-avatar/visemeModel';
import {VisemeDetector, type VisemeEvent} from './vendor/talking-avatar/visemeDetector';
import modelUrl from '@interviewflowai/talking-avatar/viseme-model.bin?url';

let model: VisemeModel | null = null;
// Analyse bounded PCM chunks independently. This avoids feeding stale state
// across an interruption, at the cost of possible boundary artefacts.
self.onmessage = async ({data}) => {
  if(data.type === 'init') {
    try {
      const response=await fetch(modelUrl);
      if(!response.ok) throw Error('model unavailable');
      model=parseVisemeModel(await response.arrayBuffer());
      self.postMessage({type:'ready'});
    } catch { self.postMessage({type:'failed'}); }
    return;
  }
  const {generation,requestId,serial,start,end,sampleRate,samples}=data;
  try {
    if(!model || !(samples instanceof Float32Array) || samples.length>sampleRate*4) throw Error('invalid PCM');
    const events:VisemeEvent[]=[];
    const detector=new VisemeDetector(model,sampleRate,start,(e)=>events.push(e));
    detector.push(samples);detector.flush();
    self.postMessage({type:'visemes',generation,requestId,serial,start,end,events});
  } catch {self.postMessage({type:'failed-chunk',generation,requestId,serial});}
};
