// audio.js — every sound is synthesised with WebAudio: a rising chime
// ladder for finds, a soft thud for misses, sparkle for hints and a
// little fanfare for finishing a scene. No audio files, no network.

let ctx = null;
let muted = false;

function ensureContext() {
  if (ctx === null) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, start, duration, type, gainPeak) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const t0 = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

// Pentatonic ladder: each find in a streak climbs one rung.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];

export function playFind(foundCount, streak) {
  const rung = LADDER[Math.min(foundCount - 1, LADDER.length - 1)];
  tone(rung, 0, 0.42, 'sine', 0.22);
  tone(rung * 2, 0.02, 0.3, 'sine', 0.07);
  if (streak >= 3) tone(rung * 1.5, 0.09, 0.36, 'triangle', 0.12);
}

export function playMiss() {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const t0 = audio.currentTime;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, t0);
  osc.frequency.exponentialRampToValueAtTime(82, t0 + 0.2);
  gain.gain.setValueAtTime(0.16, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
  osc.connect(gain).connect(audio.destination);
  osc.start(t0);
  osc.stop(t0 + 0.3);
}

export function playHint() {
  tone(1318.5, 0, 0.3, 'sine', 0.1);
  tone(1760, 0.1, 0.34, 'sine', 0.1);
  tone(2349.3, 0.2, 0.4, 'sine', 0.07);
}

export function playClick() {
  tone(740, 0, 0.09, 'triangle', 0.08);
}

export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
  notes.forEach((freq, i) => {
    tone(freq, i * 0.13, 0.5, 'triangle', 0.16);
    tone(freq / 2, i * 0.13, 0.5, 'sine', 0.07);
  });
}
