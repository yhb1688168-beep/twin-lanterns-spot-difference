// render.js — everything the player sees: the two pictures side by side,
// found-difference rings on both panels, the remaining counter, hint
// pulses, a magnifying lens, the scene menu and the victory card.

import { SCENE_W, SCENE_H } from './art.js';
import { SCENES } from './scenes.js';
import { remaining, elapsedSeconds, formatClock, grade } from './engine.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_Y = 108;
export const PANEL_X = [20, 648];
export const PANEL_W = SCENE_W;
export const PANEL_H = SCENE_H;

const INK = '#f4ead8';
const DIM = '#b8b0a0';
const GOLD = '#f2c14e';
const FOUND = '#57e389';

// Each scene is painted once per side into an offscreen canvas; the
// changed panel is the same painter with every difference switched on.
const panelCache = new Map();

export function panelCanvas(scene, side) {
  const key = `${scene.id}:${side}`;
  if (!panelCache.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = SCENE_W;
    canvas.height = SCENE_H;
    const ctx = canvas.getContext('2d');
    const alt = side === 1 ? new Set(scene.diffs.map((d) => d.id)) : new Set();
    scene.paint(ctx, alt);
    panelCache.set(key, canvas);
  }
  return panelCache.get(key);
}

function panelAt(x, y) {
  for (let side = 0; side < 2; side++) {
    if (x >= PANEL_X[side] && x < PANEL_X[side] + PANEL_W &&
        y >= PANEL_Y && y < PANEL_Y + PANEL_H) {
      return { side, sx: x - PANEL_X[side], sy: y - PANEL_Y };
    }
  }
  return null;
}

export { panelAt };

function text(ctx, value, x, y, size, colour, align = 'left', weight = '700', font = 'Georgia, serif') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function rounded(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export function buttonsFor(state) {
  if (state.screen === 'menu') {
    return SCENES.map((scene, i) => ({
      id: `scene:${i}`,
      x: 40 + (i % 2) * 612,
      y: 150 + Math.floor(i / 2) * 292,
      w: 588,
      h: 272,
      label: scene.title,
    }));
  }
  if (state.screen === 'win') {
    return [
      { id: 'next', x: 470, y: 612, w: 160, h: 52, label: 'Next scene ▸' },
      { id: 'replay', x: 646, y: 612, w: 140, h: 52, label: 'Replay' },
      { id: 'menu', x: 802, y: 612, w: 120, h: 52, label: 'Scenes' },
    ];
  }
  return [
    { id: 'hint', x: 880, y: 716, w: 150, h: 52, label: `Hint (H) · ${state.run.hintsLeft}` },
    { id: 'restart', x: 1046, y: 716, w: 104, h: 52, label: 'Restart' },
    { id: 'menu', x: 1166, y: 716, w: 94, h: 52, label: 'Scenes' },
  ];
}

function drawButtons(ctx, state) {
  for (const button of buttonsFor(state)) {
    if (state.screen === 'menu') continue;
    const hover = state.hoverButton === button.id;
    rounded(ctx, button.x, button.y, button.w, button.h, 12,
      hover ? '#4a4266' : '#322c4a', hover ? GOLD : '#5a5178');
    text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1,
      19, hover ? '#ffffff' : INK, 'center', '700', 'Verdana, sans-serif');
  }
}

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#1b1830');
  g.addColorStop(0.6, '#241f3e');
  g.addColorStop(1, '#17142a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
}

function drawHud(ctx, state) {
  const { run } = state;
  const left = remaining(run);
  text(ctx, 'TWIN LANTERNS', 24, 34, 25, GOLD, 'left');
  text(ctx, run.scene.title, 24, 68, 20, INK, 'left', '400', 'Georgia, serif');
  // The counter the whole game hangs on: big, centred, unmissable.
  const counter = left === 0 ? 'ALL FOUND!' : `${run.found.size} FOUND · ${left} TO GO`;
  text(ctx, counter, VIEW_W / 2, 36, 40, left === 0 ? FOUND : '#ffffff', 'center');
  const total = run.scene.diffs.length;
  const pipW = 34;
  const startX = VIEW_W / 2 - (total * pipW) / 2 + pipW / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * pipW;
    ctx.beginPath();
    ctx.arc(x, 76, 10, 0, Math.PI * 2);
    ctx.fillStyle = i < run.found.size ? FOUND : 'rgba(244,234,216,0.18)';
    ctx.fill();
    if (i < run.found.size) {
      text(ctx, '✓', x, 77, 13, '#17301f', 'center', '900', 'Verdana, sans-serif');
    }
  }
  const seconds = elapsedSeconds(run, state.now);
  const overPar = seconds > run.scene.parSeconds;
  text(ctx, `⏱ ${formatClock(seconds)}`, 1256, 34, 30,
    overPar ? '#f28c7a' : '#ffffff', 'right', '700', 'Verdana, sans-serif');
  text(ctx, `Score ${run.score}   ·   Par ${formatClock(run.scene.parSeconds)}`,
    1256, 70, 18, DIM, 'right', '400', 'Verdana, sans-serif');
}

function drawPanels(ctx, state) {
  const { run } = state;
  const shake = state.now < state.shakeUntil
    ? Math.sin(state.now / 18) * 4 * ((state.shakeUntil - state.now) / 320)
    : 0;
  for (let side = 0; side < 2; side++) {
    const x = PANEL_X[side] + shake;
    rounded(ctx, x - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 14, '#0f0d20', '#5a5178');
    ctx.drawImage(panelCanvas(run.scene, side), x, PANEL_Y);
    // Picture tag.
    rounded(ctx, x + 12, PANEL_Y + 12, 118, 32, 9, 'rgba(15,13,32,0.78)', 'rgba(244,234,216,0.35)');
    text(ctx, side === 0 ? 'PICTURE A' : 'PICTURE B', x + 71, PANEL_Y + 29, 16,
      INK, 'center', '700', 'Verdana, sans-serif');
  }
  // Found rings on BOTH pictures, numbered in find order.
  run.foundOrder.forEach((id, index) => {
    const diff = run.scene.diffs.find((d) => d.id === id);
    const age = state.now - run.lastFindAt;
    const pop = index === run.foundOrder.length - 1 && age < 420
      ? 1 + Math.sin((age / 420) * Math.PI) * 0.35
      : 1;
    for (let side = 0; side < 2; side++) {
      const x = PANEL_X[side] + shake + diff.x;
      const y = PANEL_Y + diff.y;
      const r = Math.max(24, diff.r * 0.82) * pop;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(10,30,18,0.85)';
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = FOUND;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + r * 0.72, y - r * 0.72, 13, 0, Math.PI * 2);
      ctx.fillStyle = FOUND;
      ctx.fill();
      text(ctx, String(index + 1), x + r * 0.72, y - r * 0.72 + 1, 15,
        '#17301f', 'center', '900', 'Verdana, sans-serif');
    }
  });
  // Hint pulse.
  if (run.hintTarget && state.now < run.hintUntil) {
    const diff = run.scene.diffs.find((d) => d.id === run.hintTarget);
    const pulse = 1 + Math.sin(state.now / 160) * 0.16;
    for (let side = 0; side < 2; side++) {
      const x = PANEL_X[side] + shake + diff.x;
      const y = PANEL_Y + diff.y;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(30, diff.r) * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Fading miss crosses.
  for (const miss of run.misses) {
    const age = state.now - miss.at;
    if (age > 900) continue;
    ctx.globalAlpha = 1 - age / 900;
    for (let side = 0; side < 2; side++) {
      const x = PANEL_X[side] + shake + miss.x;
      const y = PANEL_Y + miss.y;
      ctx.strokeStyle = '#f25555';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 15, y - 15);
      ctx.lineTo(x + 15, y + 15);
      ctx.moveTo(x + 15, y - 15);
      ctx.lineTo(x - 15, y + 15);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

function drawLens(ctx, state) {
  const pointer = state.pointer;
  if (!pointer || state.screen !== 'play') return;
  const hit = panelAt(pointer.x, pointer.y);
  if (!hit) return;
  const zoom = 1.9;
  const radius = 88;
  ctx.save();
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
  ctx.clip();
  const source = panelCanvas(state.run.scene, hit.side);
  const sw = (radius * 2) / zoom;
  ctx.drawImage(source, hit.sx - sw / 2, hit.sy - sw / 2, sw, sw,
    pointer.x - radius, pointer.y - radius, radius * 2, radius * 2);
  // Rings stay visible through the lens.
  for (const id of state.run.foundOrder) {
    const diff = state.run.scene.diffs.find((d) => d.id === id);
    const lx = pointer.x + (diff.x - hit.sx) * zoom;
    const ly = pointer.y + (diff.y - hit.sy) * zoom;
    ctx.beginPath();
    ctx.arc(lx, ly, Math.max(24, diff.r * 0.82) * zoom, 0, Math.PI * 2);
    ctx.strokeStyle = FOUND;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, radius + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(15,13,32,0.8)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Handle and centre cross.
  ctx.strokeStyle = '#8a5a36';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pointer.x + radius * 0.72, pointer.y + radius * 0.72);
  ctx.lineTo(pointer.x + radius * 1.28, pointer.y + radius * 1.28);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,193,78,0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(pointer.x - 13, pointer.y);
  ctx.lineTo(pointer.x + 13, pointer.y);
  ctx.moveTo(pointer.x, pointer.y - 13);
  ctx.lineTo(pointer.x, pointer.y + 13);
  ctx.stroke();
}

function drawKeyboardCursor(ctx, state) {
  if (!state.cursor.visible || state.screen !== 'play') return;
  for (let side = 0; side < 2; side++) {
    const x = PANEL_X[side] + state.cursor.x;
    const y = PANEL_Y + state.cursor.y;
    ctx.globalAlpha = side === state.cursor.side ? 1 : 0.45;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.4;
    ctx.setLineDash([8, 7]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
}

function drawParticles(ctx, state) {
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.colour;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawFooter(ctx, state) {
  const { run } = state;
  if (state.now < run.messageUntil) {
    text(ctx, run.message, 24, 700, 23, '#ffffff', 'left', '400', 'Georgia, serif');
  }
  text(ctx, 'Click either picture · move the mouse for the magnifying lens · ' +
    'arrows + Enter also work · H hint · M mute',
    24, 748, 17, DIM, 'left', '400', 'Verdana, sans-serif');
  if (run.streak >= 2 && run.finishedAt === null) {
    text(ctx, `Streak ×${run.streak}`, 700, 700, 22, GOLD, 'left', '700', 'Verdana, sans-serif');
  }
  if (state.screen === 'play') drawButtons(ctx, state);
}

function drawMenu(ctx, state) {
  text(ctx, 'TWIN LANTERNS', VIEW_W / 2, 58, 54, GOLD, 'center');
  text(ctx, 'Spot the difference — two pictures, a handful of quiet changes. ' +
    'Click either picture to mark one.',
    VIEW_W / 2, 104, 21, INK, 'center', '400', 'Georgia, serif');
  const totalStars = SCENES.reduce((sum, scene) => sum + (state.progress[scene.id]?.stars ?? 0), 0);
  if (totalStars > 0) {
    text(ctx, `★ ${totalStars} of ${SCENES.length * 3} stars earned`,
      VIEW_W / 2, 132, 18, GOLD, 'center', '700', 'Verdana, sans-serif');
  }
  buttonsFor(state).forEach((button, i) => {
    const scene = SCENES[i];
    const hover = state.hoverButton === button.id;
    rounded(ctx, button.x, button.y, button.w, button.h, 16,
      hover ? '#322c4a' : '#262140', hover ? GOLD : '#4a4266');
    // Live thumbnail: both pictures, shrunk.
    const thumbW = 252;
    const thumbH = 230;
    ctx.drawImage(panelCanvas(scene, 0), button.x + 18, button.y + 20, thumbW / 2, thumbH);
    ctx.drawImage(panelCanvas(scene, 1), button.x + 18 + thumbW / 2 + 6, button.y + 20, thumbW / 2, thumbH);
    rounded(ctx, button.x + 18, button.y + 20, thumbW + 6, thumbH, 8, null, 'rgba(244,234,216,0.3)');
    const tx = button.x + 300;
    text(ctx, `SCENE ${i + 1}`, tx, button.y + 48, 16, scene.accent, 'left', '700', 'Verdana, sans-serif');
    text(ctx, scene.title, tx, button.y + 84, 25, '#ffffff', 'left');
    text(ctx, scene.subtitle, tx, button.y + 122, 17, DIM, 'left', '400', 'Georgia, serif');
    text(ctx, `${scene.diffs.length} differences · par ${formatClock(scene.parSeconds)}`,
      tx, button.y + 164, 18, INK, 'left', '400', 'Verdana, sans-serif');
    const done = state.progress[scene.id];
    if (done) {
      text(ctx, `${'★'.repeat(done.stars)}${'☆'.repeat(3 - done.stars)}  grade ${done.grade} · ${done.score}`,
        tx, button.y + 206, 20, GOLD, 'left', '700', 'Verdana, sans-serif');
    } else {
      text(ctx, 'Not played yet — click to start', tx, button.y + 206, 17,
        DIM, 'left', '400', 'Verdana, sans-serif');
    }
  });
}

function drawWin(ctx, state) {
  const { run } = state;
  ctx.fillStyle = 'rgba(12,10,26,0.62)';
  ctx.fillRect(0, 96, VIEW_W, 584);
  rounded(ctx, 390, 196, 500, 392, 20, '#262140', GOLD);
  const letter = grade(run, state.now);
  text(ctx, 'SCENE COMPLETE', VIEW_W / 2, 240, 22, GOLD, 'center', '700', 'Verdana, sans-serif');
  text(ctx, run.scene.title, VIEW_W / 2, 278, 28, '#ffffff', 'center');
  ctx.beginPath();
  ctx.arc(VIEW_W / 2, 368, 54, 0, Math.PI * 2);
  ctx.fillStyle = letter === 'S' ? GOLD : '#3a3358';
  ctx.fill();
  text(ctx, letter, VIEW_W / 2, 372, 62, letter === 'S' ? '#3a2c10' : '#ffffff', 'center');
  const seconds = elapsedSeconds(run, state.now);
  const lines = [
    `Time ${formatClock(seconds)}  ·  par ${formatClock(run.scene.parSeconds)}`,
    `Misses ${run.misses.length}  ·  hints used ${3 - run.hintsLeft}  ·  best streak ×${run.bestStreak}`,
    `Score ${run.score}`,
  ];
  lines.forEach((lineValue, i) => {
    text(ctx, lineValue, VIEW_W / 2, 456 + i * 34, 21, INK, 'center', '400', 'Verdana, sans-serif');
  });
  drawButtons(ctx, state);
}

export function draw(ctx, state) {
  backdrop(ctx);
  if (state.screen === 'menu') {
    drawMenu(ctx, state);
    return;
  }
  drawHud(ctx, state);
  drawPanels(ctx, state);
  drawKeyboardCursor(ctx, state);
  drawLens(ctx, state);
  drawParticles(ctx, state);
  drawFooter(ctx, state);
  if (state.screen === 'win') drawWin(ctx, state);
}
