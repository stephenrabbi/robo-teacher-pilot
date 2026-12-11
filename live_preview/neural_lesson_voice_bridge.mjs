// Bridges the live audio transport and the prerecorded neural lesson.
import {NeuralLessonPlayback} from './neural_lesson_playback.mjs';
export class NeuralLessonVoiceBridge {
  constructor(video, transport, onState = ()=>{}) {
    this.playback = new NeuralLessonPlayback(video);
    this.transport = transport;
    this.onState = onState;
    this.token = null;
    this.phase = 'ready';
    this.epoch = 0;
  }
  async ask() {
    if (this.phase !== 'ready' || this.token) return false;
    const epoch = ++this.epoch;
    this.token = this.playback.interrupt();
    this.phase = 'starting';
    try { await this.transport.start(); return epoch === this.epoch; }
    catch { if (epoch === this.epoch) this.status('closed'); return false; }
  }
  async finish() {
    if (this.phase !== 'recording') return false;
    this.phase = 'thinking';
    try { await this.transport.end(); return true; }
    catch { this.status('closed'); return false; }
  }
  status(phase) {
    this.phase = phase;
    this.onState(phase);
    // Transport emits ready only after its audio queue drains.
    if ((phase === 'ready' || phase === 'completed') && this.token) {
      const token = this.token; this.token = null;
      return this.playback.resume(token);
    }
    if (phase === 'closed') {
      this.epoch++; this.token = null; this.playback.reset();
    }
    return Promise.resolve(false);
  }
}
