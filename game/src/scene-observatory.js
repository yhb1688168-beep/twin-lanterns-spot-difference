// scene-observatory.js — Scene 4: "The Observatory on Owl Hill".
// paint(ctx, alt) draws the picture; `alt` holds the changed difference ids.

import {
  SCENE_W, SCENE_H, sky, circle, ellipse, rect, roundRect, poly, line,
  glow, stars, house, pine, lantern, seeded, cat,
} from './art.js';

export const OBSERVATORY_DIFFS = [
  { id: 'constellation', x: 122, y: 88, r: 34, label: 'A constellation star went out' },
  { id: 'comet', x: 478, y: 92, r: 38, label: 'The comet streaked away' },
  { id: 'telescope', x: 188, y: 166, r: 38, label: 'The telescope swung to a new star' },
  { id: 'owl', x: 522, y: 252, r: 32, label: 'The owl left its branch' },
  { id: 'pine', x: 338, y: 330, r: 34, label: 'A pine grew on the ridge' },
  { id: 'village-window', x: 486, y: 386, r: 28, label: 'A village window went dark' },
  { id: 'lantern-path', x: 278, y: 450, r: 30, label: 'A path lantern went out' },
  { id: 'sheep', x: 132, y: 478, r: 34, label: 'An extra sheep joined the flock' },
  { id: 'tent', x: 438, y: 486, r: 36, label: 'The tent changed its stripe' },
  { id: 'hill-cat', x: 330, y: 440, r: 30, label: 'The astronomer’s cat slipped away' },
];

function observatory(ctx, alt) {
  // Stone drum, rotating dome and the great telescope.
  rect(ctx, 128, 268, 168, 118, '#5a5f7d');
  rect(ctx, 128, 268, 26, 118, '#4c5170');
  for (let y = 292; y < 380; y += 24) line(ctx, 128, y, 296, y, 'rgba(30,34,58,0.45)', 2.4);
  roundRect(ctx, 196, 326, 34, 60, 14, '#3a3f5e');
  circle(ctx, 222, 358, 3.4, '#ffd98a');
  rect(ctx, 152, 300, 22, 28, '#ffd98a');
  rect(ctx, 252, 300, 22, 28, '#2c3e55');
  ctx.fillStyle = '#8fa3b8';
  ctx.beginPath();
  ctx.arc(212, 272, 92, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,90,115,0.65)';
  ctx.lineWidth = 3;
  for (const dx of [-58, -28, 28, 58]) {
    ctx.beginPath();
    ctx.moveTo(212 + dx, 272);
    ctx.quadraticCurveTo(212 + dx * 0.82, 196, 212, 182);
    ctx.stroke();
  }
  rect(ctx, 112, 266, 200, 14, '#74829a');
  // The slit, and the telescope poking through it at two angles.
  poly(ctx, [[196, 272], [204, 184], [228, 184], [232, 272]], '#232a47');
  ctx.save();
  ctx.translate(214, 228);
  ctx.rotate(alt.has('telescope') ? -0.98 : -0.52);
  roundRect(ctx, -13, -104, 26, 118, 9, '#c9a86a');
  roundRect(ctx, -17, -112, 34, 20, 7, '#8a6a42');
  circle(ctx, 0, -112, 9, '#bfe0ee');
  roundRect(ctx, -9, 8, 18, 26, 6, '#7d5a3a');
  ctx.restore();
  glow(ctx, 212, 196, 40, 'rgba(190,224,238,0.28)');
}

function sheep(ctx, x, y, scale, flip) {
  const rnd = seeded(Math.round(x + y));
  for (let i = 0; i < 12; i++) {
    circle(ctx, x + (rnd() - 0.5) * 44 * scale, y - 16 * scale + (rnd() - 0.5) * 18 * scale,
      (10 + rnd() * 6) * scale, '#e9e4d8');
  }
  ellipse(ctx, x + 27 * scale * flip, y - 18 * scale, 10 * scale, 8 * scale, '#4a4038');
  circle(ctx, x + 30 * scale * flip, y - 20 * scale, 2 * scale, '#ffffff');
  for (const dx of [-16, 14]) {
    line(ctx, x + dx * scale, y - 4 * scale, x + dx * scale, y + 12 * scale, '#4a4038', 4.4 * scale);
  }
}

function tentAndFire(ctx, alt) {
  // Ridge tent with a striped flysheet.
  poly(ctx, [[386, 516], [438, 442], [492, 516]], alt.has('tent') ? '#3d8e8c' : '#c96f4a');
  poly(ctx, [[412, 516], [438, 442], [466, 516]], alt.has('tent') ? '#2e6f73' : '#a85a3a');
  poly(ctx, [[424, 516], [438, 476], [453, 516]], '#3a2c26');
  line(ctx, 438, 442, 438, 424, '#5d3a2e', 4);
  poly(ctx, [[438, 424], [460, 430], [438, 437]], '#f2c14e');
  line(ctx, 392, 512, 366, 532, 'rgba(230,220,200,0.6)', 2);
  line(ctx, 486, 512, 512, 532, 'rgba(230,220,200,0.6)', 2);
  // Campfire with a kettle tripod.
  glow(ctx, 528, 500, 58, 'rgba(255,160,80,0.5)');
  for (const a of [-0.5, 0, 0.5]) {
    line(ctx, 528 + Math.sin(a) * 30, 528, 528, 466, '#5d3a2e', 4);
  }
  ellipse(ctx, 528, 492, 13, 11, '#33304a');
  poly(ctx, [[512, 528], [528, 486], [544, 528]], '#e4572e');
  poly(ctx, [[519, 528], [528, 498], [537, 528]], '#f2c14e');
  line(ctx, 506, 530, 550, 530, '#5d3a2e', 7);
  for (const dx of [-30, -14, 16, 32]) circle(ctx, 528 + dx, 534, 7, '#6b7288');
}

export function paintObservatory(ctx, alt) {
  sky(ctx, [[0, '#101736'], [0.55, '#232a52'], [0.82, '#3d3a63']]);
  stars(ctx, 101, 150, 330, '#eaf0ff');
  // Milky Way band.
  const milky = seeded(202);
  for (let i = 0; i < 130; i++) {
    const t = milky();
    const x = 60 + t * 500;
    const y = 210 - t * 150 + (milky() - 0.5) * 74;
    ctx.globalAlpha = 0.1 + milky() * 0.32;
    circle(ctx, x, y, 1 + milky() * 2.6, '#dfe8ff');
  }
  ctx.globalAlpha = 1;

  // A named constellation, one star of which can vanish.
  const cons = [[66, 118], [96, 92], [122, 88], [150, 106], [176, 84], [204, 96]];
  ctx.strokeStyle = 'rgba(190,210,245,0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  cons.forEach(([x, y], i) => {
    if (alt.has('constellation') && i === 2) return;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (alt.has('constellation') && i === 2) return;
    glow(ctx, x, y, 15, 'rgba(220,235,255,0.55)');
    circle(ctx, x, y, 3.6, '#ffffff');
  });

  // Comet with a forked tail.
  if (!alt.has('comet')) {
    const tail = ctx.createLinearGradient(420, 52, 492, 100);
    tail.addColorStop(0, 'rgba(160,220,245,0)');
    tail.addColorStop(1, 'rgba(190,235,250,0.8)');
    ctx.fillStyle = tail;
    poly(ctx, [[414, 40], [490, 88], [500, 104], [438, 78]], 'rgba(170,225,248,0.55)');
    poly(ctx, [[430, 34], [492, 90], [478, 108], [452, 66]], 'rgba(150,205,240,0.4)');
    glow(ctx, 492, 98, 34, 'rgba(210,245,255,0.8)');
    circle(ctx, 492, 98, 9, '#ffffff');
  }
  // Crescent moon, top right corner.
  glow(ctx, 566, 52, 48, 'rgba(255,240,200,0.35)');
  circle(ctx, 566, 52, 22, '#f7ecc8');
  circle(ctx, 578, 44, 19, '#141b3d');

  // Far hills and the pine ridge.
  poly(ctx, [[0, 392], [150, 322], [330, 376], [480, 330], [612, 380], [612, 440], [0, 440]], '#2c3358');
  pine(ctx, 44, 392, 1.15, '#22304a');
  pine(ctx, 86, 402, 0.9, '#28385a');
  pine(ctx, 386, 384, 1.0, '#22304a');
  if (alt.has('pine')) pine(ctx, 338, 368, 1.25, '#2e4a3a');
  pine(ctx, 574, 392, 1.05, '#22304a');

  // The owl's dead branch, right of the dome.
  ctx.strokeStyle = '#3a2f42';
  ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(612, 330);
  ctx.quadraticCurveTo(556, 300, 500, 288);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(548, 302);
  ctx.quadraticCurveTo(532, 272, 518, 256);
  ctx.stroke();
  if (!alt.has('owl')) {
    ellipse(ctx, 522, 252, 17, 21, '#8a6a52');
    ellipse(ctx, 522, 258, 11, 14, '#d9c3a0');
    circle(ctx, 515, 240, 7.5, '#f0e2c4');
    circle(ctx, 529, 240, 7.5, '#f0e2c4');
    circle(ctx, 515, 240, 3.4, '#26304a');
    circle(ctx, 529, 240, 3.4, '#26304a');
    poly(ctx, [[518, 247], [526, 247], [522, 252]], '#e9a13b');
    poly(ctx, [[508, 228], [512, 216], [518, 227]], '#8a6a52');
    poly(ctx, [[536, 228], [532, 216], [526, 227]], '#8a6a52');
  }

  observatory(ctx, alt);

  // Village in the valley, right side.
  house(ctx, 408, 372, 58, 62, '#6b5a63', '#3d3555', [0, 1]);
  house(ctx, 472, 362, 64, 72, '#7d6560', '#4a3550', alt.has('village-window') ? [1] : [0, 1]);
  house(ctx, 542, 380, 56, 56, '#65586e', '#36304e', [0]);
  rect(ctx, 0, 434, SCENE_W, SCENE_H - 434, '#2e3d4a');
  poly(ctx, [[0, 434], [200, 408], [420, 434], [612, 424], [612, 560], [0, 560]], '#33465a');
  const tufts = seeded(77);
  for (let i = 0; i < 70; i++) {
    const x = tufts() * SCENE_W;
    const y = 446 + tufts() * 106;
    line(ctx, x, y, x + 3, y - 8, 'rgba(120,160,140,0.5)', 2);
  }

  // Winding lantern path from the observatory door.
  const path = [[212, 392], [238, 424], [262, 462], [300, 500], [352, 534]];
  ctx.strokeStyle = 'rgba(216,196,160,0.5)';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(path[0][0], path[0][1]);
  for (const [x, y] of path.slice(1)) ctx.lineTo(x, y);
  ctx.stroke();
  path.slice(1, 4).forEach(([x, y], i) => {
    const out = i === 1 && alt.has('lantern-path');
    rect(ctx, x + 13, y - 4, 5, 30, '#3a2f42');
    lantern(ctx, x + 16, y - 12, 11, out ? '#6b6f7d' : '#f28c4e', !out);
  });

  // The astronomer's cat sitting on a path stone.
  ellipse(ctx, 330, 452, 26, 10, '#4c5170');
  if (!alt.has('hill-cat')) cat(ctx, 330, 448, 0.95, '#1e2238');

  sheep(ctx, 84, 500, 1.0, 1);
  sheep(ctx, 168, 524, 0.85, -1);
  if (alt.has('sheep')) sheep(ctx, 132, 476, 0.8, 1);
  tentAndFire(ctx, alt);

  // Fireflies.
  const flies = seeded(303);
  for (let i = 0; i < 22; i++) {
    const x = flies() * SCENE_W;
    const y = 400 + flies() * 140;
    glow(ctx, x, y, 9, 'rgba(255,240,160,0.5)');
    circle(ctx, x, y, 1.9, '#fff2b0');
  }
}
