/* Neural lesson playback: pause for live questions, resume the exact timestamp. */
export class NeuralLessonPlayback {
  constructor(video) {
    this.video = video;
    this.generation = 0;
    this.checkpoint = null;
  }
  interrupt() {
    if (this.checkpoint) return this.checkpoint;
    const video = this.video;
    this.checkpoint = Object.freeze({
      generation: ++this.generation,
      source: video.currentSrc || video.src,
      time: Number.isFinite(video.currentTime) ? video.currentTime : 0,
      wasPlaying: !video.paused && !video.ended
    });
    video.pause();
    return this.checkpoint;
  }
  async resume(checkpoint, {play = true} = {}) {
    const video = this.video;
    if (!checkpoint || this.checkpoint !== checkpoint ||
        checkpoint.generation !== this.generation ||
        checkpoint.source !== (video.currentSrc || video.src)) return false;
    if (!Number.isFinite(video.duration) || video.readyState < 1) return false;
    video.currentTime = Math.min(checkpoint.time, video.duration);
    this.checkpoint = null;
    if (play && checkpoint.wasPlaying) {
      try { await video.play(); }
      catch { return false; }
    }
    return true;
  }
  reset() {
    this.generation++;
    this.checkpoint = null;
    this.video.pause();
  }
}
