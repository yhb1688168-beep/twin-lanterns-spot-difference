// main.js — Twin Lanterns boot: state, the frame loop and the actions
// that input.js calls. Scene painters live in scene-*.js, rules in
// engine.js, drawing in render.js, sound in audio.js.

import { SCENES } from './scenes.js';
import { newRun, guess, useHint, grade, starsFor } from './engine.js';
import { draw, VIEW_W, VIEW_H } from './render.js';
import { attachInput } from './input.js';
import { stageShot, burst } from './shots.js';
import {
  playFind, playMiss, playHint, playClick, playWin, setMuted, isMuted,
} from './audio.js';

const canvas = document.getElementById('game');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const ctx = canvas.getContext('2d');

const state = {
  screen: 'menu',
  sceneIndex: 0,
  run: null,
  progress: {},
  pointer: null,
  hoverButton: null,
  cursor: { x: 306, y: 280, side: 0, visible: false },
  particles: [],
  shakeUntil: 0,
  now: performance.now(),
};

function startScene(index) {
  state.sceneIndex = index;
  state.run = newRun(SCENES[index], performance.now());
  state.screen = 'play';
  state.particles = [];
  state.cursor = { x: 306, y: 280, side: 0, visible: false };
}

function recordProgress() {
  const letter = grade(state.run, performance.now());
  const previous = state.progress[state.run.scene.id];
  if (!previous || state.run.score > previous.score) {
    state.progress[state.run.scene.id] = {
      grade: letter,
      stars: starsFor(letter),
      score: state.run.score,
    };
  }
}

const actions = {
  startScene,

  guess(x, y, side) {
    if (state.screen !== 'play') return;
    const now = performance.now();
    const result = guess(state.run, x, y, now);
    if (result.kind === 'find') {
      playFind(state.run.found.size, result.streak);
      burst(state, result.diff, side);
      burst(state, result.diff, 1 - side, 14);
      if (result.left === 0) {
        recordProgress();
        playWin();
        window.setTimeout(() => {
          if (state.run && state.run.finishedAt !== null) state.screen = 'win';
        }, 900);
      }
    } else if (result.kind === 'miss') {
      playMiss();
      state.shakeUntil = now + 320;
    }
  },

  button(id) {
    playClick();
    if (id.startsWith('scene:')) {
      startScene(Number(id.slice('scene:'.length)));
    } else if (id === 'hint') {
      const target = useHint(state.run, performance.now());
      if (target) playHint();
    } else if (id === 'restart' || id === 'replay') {
      startScene(state.sceneIndex);
    } else if (id === 'next') {
      startScene((state.sceneIndex + 1) % SCENES.length);
    } else if (id === 'menu') {
      state.screen = 'menu';
    }
  },

  toggleMute() {
    setMuted(!isMuted());
    if (state.run) {
      state.run.message = isMuted() ? 'Sound off.' : 'Sound on.';
      state.run.messageUntil = performance.now() + 1800;
    }
  },
};

attachInput(canvas, state, actions);
startScene(0);
state.screen = 'menu';
stageShot(state, actions);

function frame(now) {
  state.now = now;
  // Spark particles drift, fall and fade.
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const p of state.particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.055;
    p.life -= 0.022;
  }
  draw(ctx, state);
  window.requestAnimationFrame(frame);
}

window.requestAnimationFrame(frame);
