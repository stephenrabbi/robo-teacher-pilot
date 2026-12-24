// The existing classroom audio context is the one clock. No audio is played here.
export function createPassiveTimeline() {
  let request = null, events = [], ranges = [];
  return {
    reset(id = null) { request = id; events = []; ranges = []; },
    add(id, items, start, end, now) {
      if (id !== request || !(end > start) || end <= now) return false;
      const cutoff = now - 500;
      // Keep one context interval; gaps must remain neutral.
      ranges = ranges.filter(r => r.end > cutoff);
      events = events.filter(e => e.ms >= cutoff);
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
      // Bounded memory even with long narration/scheduled bursts.
      if(events.length>1500 || ranges.length>120){events=[];ranges=[];return false}
      return true;
    },
    frame(now, running = true) {
      if(!running) return [];
      const range = ranges.find(r=>now>=r.start && now<r.end);
      if(!range) return [];
      const current = events.filter(e=>e.ms>=range.start-1 && e.ms<=range.end+1);
      return current.length ? [{id:0,ms:range.start},...current,{id:0,ms:range.end}] : [];
    }
  };
}
