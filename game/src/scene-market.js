// scene-market.js — Scene 2: "Morning Market in Bell Square".
// paint(ctx, alt) draws the picture; `alt` holds the changed difference ids.

import {
  SCENE_W, SCENE_H, sky, circle, ellipse, rect, roundRect, poly, line,
  glow, cloud, house, tree, cat, bunting, seeded, bird,
} from './art.js';

export const MARKET_DIFFS = [
  { id: 'clock', x: 306, y: 118, r: 34, label: 'The tower clock tells a different time' },
  { id: 'bunting-flag', x: 150, y: 198, r: 28, label: 'A bunting flag is missing' },
  { id: 'awning', x: 118, y: 298, r: 36, label: 'The left awning changed its stripes' },
  { id: 'balloons', x: 546, y: 170, r: 34, label: 'One balloon popped' },
  { id: 'shutters', x: 438, y: 262, r: 30, label: 'The blue shutters closed' },
  { id: 'apples', x: 72, y: 326, r: 32, label: 'The apples turned green' },
  { id: 'stall-cat', x: 492, y: 348, r: 30, label: 'The stall cat moved on' },
  { id: 'duck', x: 258, y: 478, r: 32, label: 'The fountain duck paddled away' },
  { id: 'pigeon', x: 452, y: 522, r: 28, label: 'A pigeon joined the flock' },
];

function clockTower(ctx, alt) {
  rect(ctx, 272, 150, 68, 220, '#c9a06a');
  rect(ctx, 272, 150, 12, 220, '#b58c55');
  for (let y = 176; y < 360; y += 30) line(ctx, 272, y, 340, y, 'rgba(120,84,44,0.35)', 2);
  poly(ctx, [[262, 152], [306, 92], [350, 152]], '#7d4a56');
  circle(ctx, 306, 86, 7, '#e9a13b');
  line(ctx, 306, 86, 306, 66, '#7d4a56', 4);
  poly(ctx, [[306, 66], [330, 72], [306, 79]], '#d64545');
  // Clock face: ten past ten on the left, twenty to four on the right.
  circle(ctx, 306, 118, 27, '#f6efdd');
  ctx.strokeStyle = '#7d4a56';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(306, 118, 27, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 306 + Math.sin(a) * 21, 118 - Math.cos(a) * 21, 1.8, '#7d4a56');
  }
  const hourA = alt.has('clock') ? (3.66 / 12) * Math.PI * 2 : (10.16 / 12) * Math.PI * 2;
  const minA = alt.has('clock') ? (40 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(ctx, 306, 118, 306 + Math.sin(hourA) * 13, 118 - Math.cos(hourA) * 13, '#33304a', 4.4);
  line(ctx, 306, 118, 306 + Math.sin(minA) * 19, 118 - Math.cos(minA) * 19, '#33304a', 3);
  circle(ctx, 306, 118, 3.4, '#d64545');
  // Arched doorway and two slit windows.
  roundRect(ctx, 290, 316, 32, 54, 14, '#5d3a2e');
  roundRect(ctx, 298, 206, 16, 30, 8, '#33415c');
  roundRect(ctx, 298, 258, 16, 30, 8, '#33415c');
}

function stall(ctx, x, y, awningA, awningB, goods) {
  // Wooden counter, posts, striped awning and crates of goods.
  rect(ctx, x, y + 62, 168, 66, '#8a5a36');
  rect(ctx, x - 6, y + 54, 180, 12, '#a06a42');
  for (let i = 0; i < 5; i++) line(ctx, x + 14 + i * 36, y + 68, x + 14 + i * 36, y + 124, 'rgba(70,44,22,0.5)', 3);
  rect(ctx, x + 4, y, 7, 62, '#6b4426');
  rect(ctx, x + 157, y, 7, 62, '#6b4426');
  for (let i = 0; i < 7; i++) {
    const sx = x - 12 + i * 28;
    poly(ctx, [[sx, y + 16], [sx + 14, y - 16], [sx + 42, y - 16], [sx + 28, y + 16]],
      i % 2 === 0 ? awningA : awningB);
    ctx.beginPath();
    ctx.arc(sx + 14, y + 16, 14, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.fill();
  }
  goods(ctx, x, y);
}

function fruitCrates(ctx, x, y, alt) {
  const crate = (cx, cy, colours) => {
    roundRect(ctx, cx, cy, 62, 34, 3, '#96603c');
    line(ctx, cx, cy + 12, cx + 62, cy + 12, '#7a4a2e', 3);
    const rnd = seeded(cx);
    for (let i = 0; i < 8; i++) {
      circle(ctx, cx + 9 + (i % 4) * 15, cy - 2 - Math.floor(i / 4) * 11 + rnd() * 3, 7.5,
        colours[i % colours.length]);
    }
  };
  crate(x + 8, y + 22, alt.has('apples') ? ['#7fb069', '#95c47a'] : ['#d64545', '#e4572e']);
  crate(x + 80, y + 22, ['#e9a13b', '#f2c14e']);
  crate(x + 44, y - 14, ['#8e5ea2', '#a87bb5']);
}

function breadAndJars(ctx, x, y) {
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, x + 28 + i * 34, y + 38, 15, 9, '#d9a05b');
    line(ctx, x + 20 + i * 34, y + 34, x + 30 + i * 34, y + 30, '#b57e3e', 2.4);
  }
  for (let i = 0; i < 5; i++) {
    roundRect(ctx, x + 18 + i * 30, y + 2, 17, 24, 4, ['#c94f4f', '#e9a13b', '#7fb069', '#5b8e7d', '#8e5ea2'][i]);
    rect(ctx, x + 18 + i * 30, y - 3, 17, 6, '#6b4426');
  }
}

function fountain(ctx, alt) {
  ellipse(ctx, 306, 492, 118, 30, '#8fa3b8');
  ellipse(ctx, 306, 486, 112, 27, '#b9cbdc');
  ellipse(ctx, 306, 484, 98, 22, '#7fb6c9');
  const rnd = seeded(31);
  for (let i = 0; i < 22; i++) {
    ctx.globalAlpha = 0.35 + rnd() * 0.4;
    rect(ctx, 222 + rnd() * 168, 470 + rnd() * 26, 7 + rnd() * 12, 2, '#eaf6fb');
  }
  ctx.globalAlpha = 1;
  rect(ctx, 298, 424, 16, 52, '#9db2c6');
  ellipse(ctx, 306, 426, 42, 11, '#b9cbdc');
  ellipse(ctx, 306, 423, 36, 9, '#7fb6c9');
  circle(ctx, 306, 404, 11, '#9db2c6');
  poly(ctx, [[306, 392], [318, 372], [326, 394]], '#8fa3b8');
  // Spray arcs from the finial.
  ctx.strokeStyle = 'rgba(210,238,250,0.85)';
  ctx.lineWidth = 2.6;
  for (const dx of [-52, -30, 30, 52]) {
    ctx.beginPath();
    ctx.moveTo(306, 396);
    ctx.quadraticCurveTo(306 + dx * 0.7, 408, 306 + dx, 452);
    ctx.stroke();
  }
  if (!alt.has('duck')) {
    ellipse(ctx, 252, 482, 17, 10, '#f2c14e');
    circle(ctx, 266, 472, 8.5, '#f2c14e');
    poly(ctx, [[273, 470], [284, 474], [273, 478]], '#e4572e');
    circle(ctx, 268, 470, 1.8, '#33304a');
    poly(ctx, [[236, 478], [226, 468], [240, 470]], '#e0a83a');
  }
}

export function paintMarket(ctx, alt) {
  sky(ctx, [[0, '#8ec9e8'], [0.45, '#cfe9f2'], [0.75, '#f7e3b8']]);
  glow(ctx, 84, 70, 90, 'rgba(255,236,170,0.65)');
  circle(ctx, 84, 70, 30, '#ffd94e');
  cloud(ctx, 210, 58, 0.85, 'rgba(255,255,255,0.92)');
  cloud(ctx, 470, 44, 0.7, 'rgba(255,255,255,0.9)');
  cloud(ctx, 556, 116, 0.55, 'rgba(255,250,238,0.85)');
  bird(ctx, 150, 118, 0.8, '#5b7a94');
  bird(ctx, 196, 96, 0.65, '#5b7a94');

  // Back row of town houses.
  house(ctx, 8, 252, 76, 118, '#e8c9a0', '#a85a4a', [0, 2]);
  house(ctx, 92, 232, 84, 138, '#e5b8a2', '#8c4a56', [1]);
  house(ctx, 368, 238, 82, 132, '#dcc7a8', '#7d5a63', [0]);
  house(ctx, 512, 256, 88, 114, '#e8c9a0', '#96603c', [1, 2]);

  // The shuttered window on the cream house.
  rect(ctx, 424, 244, 30, 38, '#ffe9a8');
  rect(ctx, 437, 244, 3, 38, '#8a6a42');
  if (alt.has('shutters')) {
    rect(ctx, 424, 244, 14, 38, '#3d6e9e');
    rect(ctx, 440, 244, 14, 38, '#35628e');
    for (let y = 250; y < 278; y += 6) {
      line(ctx, 426, y, 436, y, 'rgba(20,40,70,0.5)', 2);
      line(ctx, 442, y, 452, y, 'rgba(20,40,70,0.5)', 2);
    }
  } else {
    rect(ctx, 408, 244, 14, 38, '#3d6e9e');
    rect(ctx, 456, 244, 14, 38, '#3d6e9e');
    for (let y = 250; y < 278; y += 6) {
      line(ctx, 410, y, 420, y, 'rgba(20,40,70,0.5)', 2);
      line(ctx, 458, y, 468, y, 'rgba(20,40,70,0.5)', 2);
    }
  }
  roundRect(ctx, 420, 286, 38, 10, 3, '#7fb069');
  for (const fx of [428, 439, 450]) circle(ctx, fx, 285, 4, '#e4572e');

  clockTower(ctx, alt);
  tree(ctx, 196, 372, 1.05, '#5b8e5a', '#e4572e');
  tree(ctx, 416, 372, 0.95, '#6fa065', null);

  // Bunting across the square; one flag can go missing.
  const flagColours = ['#d64545', '#e9a13b', '#5b8e7d', '#3d6e9e', '#e88ca0'];
  bunting(ctx, 26, 168, 272, 150, flagColours, 9, alt.has('bunting-flag') ? 4 : -1);
  bunting(ctx, 340, 150, 590, 172, flagColours, 9, -1);

  // Cobblestone square.
  rect(ctx, 0, 370, SCENE_W, SCENE_H - 370, '#cbb59a');
  const cobbles = seeded(17);
  for (let i = 0; i < 130; i++) {
    const x = cobbles() * SCENE_W;
    const y = 378 + cobbles() * 176;
    ellipse(ctx, x, y, 13 + cobbles() * 14, 5 + cobbles() * 4,
      cobbles() > 0.5 ? 'rgba(160,132,102,0.5)' : 'rgba(226,204,172,0.55)');
  }

  // The two market stalls.
  stall(ctx, 34, 300, alt.has('awning') ? '#3d6e9e' : '#d64545', '#f6efdd',
    (c, x, y) => fruitCrates(c, x, y, alt));
  stall(ctx, 410, 300, '#5b8e7d', '#f6efdd', breadAndJars);
  if (!alt.has('stall-cat')) cat(ctx, 492, 352, 0.95, '#8a5a36');

  // Balloon seller's bunch by the right stall.
  const balloons = [[520, 178, '#d64545'], [546, 162, '#e9a13b'], [568, 184, '#3d6e9e'],
    [534, 204, '#e88ca0'], [560, 214, '#5b8e7d']];
  balloons.forEach(([x, y, colour], i) => {
    if (alt.has('balloons') && i === 1) return;
    line(ctx, x, y + 24, 544, 300, 'rgba(90,70,50,0.55)', 1.4);
    ellipse(ctx, x, y, 17, 21, colour);
    ellipse(ctx, x - 6, y - 7, 5, 8, 'rgba(255,255,255,0.45)');
    poly(ctx, [[x - 4, y + 21], [x + 4, y + 21], [x, y + 27]], colour);
  });
  circle(ctx, 544, 286, 10, '#8a5a44');
  poly(ctx, [[530, 278], [558, 278], [544, 262]], '#e9a13b');
  roundRect(ctx, 532, 296, 24, 40, 8, '#7d4a56');

  fountain(ctx, alt);

  // Pigeons pecking around the fountain.
  const pigeon = (x, y, flip) => {
    ellipse(ctx, x, y, 13, 9, '#8d99ae');
    circle(ctx, x + 11 * flip, y - 8, 6, '#6b7a90');
    poly(ctx, [[x + 16 * flip, y - 8], [x + 22 * flip, y - 6], [x + 16 * flip, y - 4]], '#e9a13b');
    poly(ctx, [[x - 11 * flip, y - 2], [x - 22 * flip, y - 9], [x - 20 * flip, y + 3]], '#74829a');
    line(ctx, x - 3, y + 8, x - 3, y + 14, '#c96f4a', 2);
    line(ctx, x + 4, y + 8, x + 4, y + 14, '#c96f4a', 2);
  };
  pigeon(150, 516, 1);
  pigeon(196, 534, -1);
  pigeon(420, 530, 1);
  if (alt.has('pigeon')) pigeon(452, 518, -1);
  pigeon(492, 540, 1);

  // Flower buckets in the near corners.
  for (const bx of [52, 548]) {
    poly(ctx, [[bx - 24, 548], [bx + 24, 548], [bx + 17, 508], [bx - 17, 508]], '#5b7a94');
    const rnd = seeded(bx);
    for (let i = 0; i < 9; i++) {
      circle(ctx, bx - 18 + rnd() * 36, 492 + rnd() * 18, 7,
        ['#e4572e', '#e88ca0', '#f2c14e', '#d64545'][i % 4]);
    }
  }
}
