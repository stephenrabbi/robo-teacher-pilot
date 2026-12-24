// One owner of audio at a time; invalidates stale async completions on stop/reset.
export function createPlayback(onState) {
  let generation = 0;
  let current = null;
  let playing = false;
  return {
    setAvatar(avatar) {
      this.reset();
      current = avatar;
      onState('ready');
    },
    async play(file) {
      if (!current || playing || !file || file.size > 5 * 1024 * 1024) return false;
      const token = ++generation;
      const avatar = current;
      playing = true;
      onState('playing');
      try {
        await avatar.speak(file);
        if (token === generation) {
          playing = false;
          onState('ready');
        }
        return token === generation;
      } catch {
        if (token === generation) {
          playing = false;
          onState('error');
        }
        return false;
      }
    },
    stop() {
      ++generation;
      playing = false;
      current?.stopSpeaking();
      if (current) onState('ready');
    },
    reset() {
      ++generation;
      playing = false;
      current?.dispose();
      current = null;
      onState('idle');
    }
  };
}
