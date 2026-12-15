// art.js — shared drawing primitives for every scene painter.
// All scenes are painted in code on canvas: no images, no network.
// Scene space is always 612 x 560 units, origin at the panel's top-left.

export const SCENE_W = 612;
export const SCENE_H = 560;

// Deterministic pseudo-random stream so both panels (and every reload)
// scatter stars, stones and sparkles in exactly the same places.
export function seeded(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// A soft radial glow, used for lanterns, windows and the moon.
export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, colour) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * SCENE_W;
    const y = rnd() * maxY;
    const r = 0.8 + rnd() * 1.7;
    ctx.globalAlpha = 0.35 + rnd() * 0.65;
    circle(ctx, x, y, r, colour);
    if (rnd() > 0.86) {
      line(ctx, x - r * 3, y, x + r * 3, y, colour, 1);
      line(ctx, x, y - r * 3, x, y + r * 3, colour, 1);
    }
  }
  ctx.globalAlpha = 1;
}

export function cloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 6, 20], [-30, 7, 19], [8, -11, 21], [-14, -8, 16]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  roundRect(ctx, x - 46 * scale, y - 2 * scale, 92 * scale, 18 * scale, 9 * scale, colour);
}

// A little house with a pitched roof and lit windows.
export function house(ctx, x, y, w, h, wall, roof, litWindows) {
  rect(ctx, x, y, w, h, wall);
  poly(ctx, [[x - 6, y + 2], [x + w / 2, y - h * 0.42], [x + w + 6, y + 2]], roof);
  rect(ctx, x + w * 0.42, y + h * 0.52, w * 0.18, h * 0.48, '#4a3226');
  const cols = Math.max(1, Math.floor(w / 26));
  for (let i = 0; i < cols; i++) {
    const wx = x + 8 + i * ((w - 16) / cols);
    const lit = litWindows.includes(i);
    rect(ctx, wx, y + h * 0.22, 11, 14, lit ? '#ffd98a' : '#2c3e55');
    rect(ctx, wx + 5, y + h * 0.22, 1.6, 14, 'rgba(60,40,20,0.55)');
    rect(ctx, wx, y + h * 0.22 + 6.5, 11, 1.6, 'rgba(60,40,20,0.55)');
  }
}

// A round-canopy tree with a few fruit dots.
export function tree(ctx, x, y, scale, leaf, fruit) {
  rect(ctx, x - 4 * scale, y - 46 * scale, 8 * scale, 46 * scale, '#5b4030');
  for (const [dx, dy, r] of [[0, -78, 34], [-26, -58, 25], [26, -58, 25], [0, -52, 27]]) {
    circle(ctx, x + dx * scale, y + dy * scale, r * scale, leaf);
  }
  if (fruit) {
    const rnd = seeded(Math.round(x * 7 + y));
    for (let i = 0; i < 9; i++) {
      circle(ctx, x + (rnd() - 0.5) * 62 * scale, y - (48 + rnd() * 48) * scale, 3.2 * scale, fruit);
    }
  }
}

export function pine(ctx, x, y, scale, colour) {
  rect(ctx, x - 3 * scale, y - 16 * scale, 6 * scale, 16 * scale, '#4a3628');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * scale;
    const top = y - (34 + i * 26) * scale;
    poly(ctx, [[x - w / 2, top + 30 * scale], [x, top], [x + w / 2, top + 30 * scale]], colour);
  }
}

// A sitting cat silhouette with ears and a curled tail.
export function cat(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y - 10 * scale, 11 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, x, y - 28 * scale, 9 * scale, colour);
  poly(ctx, [[x - 8 * scale, y - 33 * scale], [x - 6 * scale, y - 43 * scale], [x - 1 * scale, y - 35 * scale]], colour);
  poly(ctx, [[x + 8 * scale, y - 33 * scale], [x + 6 * scale, y - 43 * scale], [x + 1 * scale, y - 35 * scale]], colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + 13 * scale, y - 6 * scale, 9 * scale, Math.PI * 0.9, Math.PI * 1.9);
  ctx.stroke();
}

// A hanging paper lantern with ribs and a tassel.
export function lantern(ctx, x, y, r, colour, lit) {
  if (lit) glow(ctx, x, y, r * 2.6, 'rgba(255,190,90,0.5)');
  ellipse(ctx, x, y, r, r * 0.82, colour);
  ctx.strokeStyle = 'rgba(90,40,20,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 1.5, r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r * 0.92, r * 0.68, 4, '#7a4a22');
  rect(ctx, x - r * 0.34, y + r * 0.82, r * 0.68, 4, '#7a4a22');
  line(ctx, x, y + r * 0.9, x, y + r * 1.45, '#c0392b', 2.4);
}

// A small bird: two arcs for wings.
export function bird(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.2 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y, 7 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * scale, y, 7 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

// String of bunting flags between two points, sagging in the middle.
export function bunting(ctx, x1, y1, x2, y2, colours, flagCount, skipIndex) {
  const sag = 26;
  ctx.strokeStyle = 'rgba(70,50,35,0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flagCount; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / flagCount;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 17]], colours[i % colours.length]);
  }
}

export function flower(ctx, x, y, scale, petal, centre) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 5 * scale, y + Math.sin(a) * 5 * scale, 4.4 * scale, petal);
  }
  circle(ctx, x, y, 3.4 * scale, centre);
}
