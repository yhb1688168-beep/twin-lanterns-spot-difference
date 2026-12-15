// shots.js — staged moments for the entry screenshots (?shot=cover etc).
// Each stage is a real game state reached through the engine's own guess
// and hint calls, so a screenshot can never show anything the game
// itself cannot do. Normal play never passes a shot parameter.

import { guess, useHint } from './engine.js';

const SPARK_COLOURS = ['#57e389', '#f2c14e', '#ffffff', '#8fd8ff'];

export function burst(state, diff, side, count = 26) {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 1.2 + Math.random() * 3.2;
    state.particles.push({
      x: (side === 0 ? 20 : 648) + diff.x,
      y: 108 + diff.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.1,
      life: 1,
      size: 2.4 + Math.random() * 3.4,
      colour: SPARK_COLOURS[i % SPARK_COLOURS.length],
    });
  }
}

function findById(state, id, at) {
  const diff = state.run.scene.diffs.find((d) => d.id === id);
  guess(state.run, diff.x, diff.y, at);
  return diff;
}

// Returns true when a shot parameter staged the state.
export function stageShot(state, actions) {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (!shot) return false;
  const now = performance.now();
  if (shot === 'menu') {
    state.screen = 'menu';
    state.progress = {
      harbour: { grade: 'S', stars: 3, score: 2680 },
      market: { grade: 'A', stars: 3, score: 2410 },
    };
    return true;
  }
  if (shot === 'cover') {
    // Harbour, four found and ringed, four still hiding, hint ring lit.
    actions.startScene(0);
    state.run.startedAt = now - 83000;
    for (const id of ['moon', 'sail-stripe', 'lantern', 'cat']) {
      findById(state, id, now - 4000);
    }
    state.run.lastFindAt = now - 4000;
    useHint(state.run, now);
    state.run.hintUntil = now + 60000;
    state.run.message = 'The crate cat wandered off. 4 to go.';
    state.run.messageUntil = now + 60000;
    state.now = now;
    return true;
  }
  if (shot === 'market') {
    // Market mid-hunt with the magnifying lens over the fountain duck.
    actions.startScene(1);
    state.run.startedAt = now - 64000;
    for (const id of ['clock', 'awning', 'balloons', 'apples', 'shutters']) {
      findById(state, id, now - 3000);
    }
    state.run.lastFindAt = now - 3000;
    state.pointer = { x: 648 + 258, y: 108 + 478 };
    state.run.message = 'The blue shutters closed. 4 to go.';
    state.run.messageUntil = now + 60000;
    state.now = now;
    return true;
  }
  if (shot === 'garden') {
    actions.startScene(2);
    state.run.startedAt = now - 118000;
    for (const id of ['blossom', 'smoke', 'round-window', 'koi', 'frog', 'teapot']) {
      findById(state, id, now - 3000);
    }
    state.run.lastFindAt = now - 3000;
    state.run.message = 'The teapot left the table. 4 to go.';
    state.run.messageUntil = now + 60000;
    state.now = now;
    return true;
  }
  if (shot === 'win') {
    actions.startScene(3);
    state.run.startedAt = now - 142000;
    for (const diff of state.run.scene.diffs) {
      findById(state, diff.id, now - 2000);
    }
    state.run.finishedAt = now - 2000;
    state.screen = 'win';
    state.now = now;
    return true;
  }
  return false;
}
