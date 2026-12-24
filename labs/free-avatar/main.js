import { TalkingAvatar } from '@interviewflowai/talking-avatar';
import avatarUrl from '@interviewflowai/talking-avatar/avatars/female.glb?url';
import modelUrl from '@interviewflowai/talking-avatar/viseme-model.bin?url';
import { createPlayback } from './playback.mjs';

const $ = id => document.getElementById(id);
let state = 'idle';
let loading = false;
let pending = null;
let generation = 0;
const messages = {
  idle: 'Load the local avatar to begin.',
  ready: 'Avatar ready. Choose a recording and play.',
  playing: 'Playing or analysing your recording…',
  error: 'Unable to play this recording. Choose a supported audio format and try again.'
};
function controls() {
  $('load').disabled = loading || state !== 'idle';
  $('play').disabled = loading || !['ready', 'error'].includes(state) || !$('clip').files[0];
  $('stop').disabled = state !== 'playing';
  $('reset').disabled = !loading && state === 'idle';
}
const playback = createPlayback(next => {
  state = next;
  $('status').textContent = messages[next];
  controls();
});
$('clip').addEventListener('change', controls);
$('load').addEventListener('click', async () => {
  if (loading || state !== 'idle') return;
  const token = ++generation;
  loading = true;
  $('status').textContent = 'Loading local 3D model…';
  controls();
  try {
    pending = new TalkingAvatar({container: $('avatar'), avatarUrl, modelUrl});
    const avatar = pending;
    await avatar.ready;
    if (generation !== token) return;
    pending = null;
    playback.setAvatar(avatar);
  } catch {
    if (generation !== token) return;
    pending?.dispose();
    pending = null;
    $('status').textContent = '3D preview unavailable on this device.';
  } finally {
    if (generation === token) {
      loading = false;
      controls();
    }
  }
});
$('play').addEventListener('click', () => {
  const file = $('clip').files[0];
  if (file?.size > 5 * 1024 * 1024) {
    $('status').textContent = 'Choose a recording smaller than 5 MB.';
    return;
  }
  void playback.play(file);
});
$('stop').addEventListener('click', () => playback.stop());
function reset() {
  ++generation;
  loading = false;
  pending?.dispose();
  pending = null;
  playback.reset();
  $('clip').value = '';
  controls();
}
$('reset').addEventListener('click', reset);
window.addEventListener('pagehide', reset);
