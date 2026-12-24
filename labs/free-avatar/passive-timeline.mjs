// The existing classroom audio context is the one clock. No audio is played here.
export function createPassiveTimeline() {
  let request = null, events = [], ranges = [];
  const empty = Object.freeze([]);
  return {
    reset(id = null) { request = id; events = []; ranges = []; },
    add(id, items, start, end, now) {
      if (id !== request || !(end > start) || end <= now) return false;
      const cutoff = now - 500;
      // Keep one context interval; gaps must remain neutral.
      ranges = ranges.filter(r => r.end > cutoff);
      // Retain the last valid event in each surviving range so a long
      // sustained viseme does not disappear just because it is old.
      const retained = ranges.map(r=>{
        for(let i=events.length-1;i>=0;i--){const e=events[i];if(e.ms>=r.start-1&&e.ms<cutoff&&e.ms<=r.end+1)return e}
        return null;
      }).filter(Boolean);
      events = [...new Set([...retained,...events.filter(e => e.ms >= cutoff)])];
      ranges.push({start,end});
      ranges.sort((a,b)=>a.start-b.start);
      const merged = [];
      for(const range of ranges) {
        const previous=merged.at(-1);
        if(previous && range.start <= previous.end+2) previous.end=Math.max(previous.end,range.end);
        else merged.push({...range});
      }
      ranges=merged;
      events.push(...items.filter(e => Number.isFinite(e.ms) && e.ms >= start-1 && e.ms <= end+1 && Number.isInteger(e.id) && e.id >= 0 && e.id <= 21));
      events.sort((a,b)=>a.ms-b.ms);
      events=events.filter((e,i)=>i===0||e.ms!==events[i-1].ms||e.id!==events[i-1].id);
      // Bounded memory even with long narration/scheduled bursts.
      if(events.length>1500 || ranges.length>120){events=[];ranges=[];return false}
      // Prepare each range only when new model results arrive, not on each
      // animation frame. Stable references let the renderer cache segments.
      for(const range of ranges){
        const current=events.filter(e=>e.ms>=range.start-1&&e.ms<=range.end+1);
        range.timeline=current.length?[{id:0,ms:range.start},...current,{id:0,ms:range.end}]:empty;
      }
      return true;
    },
    frame(now, running = true) {
      if(!running) return empty;
      const range = ranges.find(r=>now>=r.start && now<r.end);
      return range?.timeline||empty;
    }
  };
}
