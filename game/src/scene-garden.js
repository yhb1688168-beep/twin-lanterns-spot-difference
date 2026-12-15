// scene-garden.js — Scene 3: "The Tea Garden After Rain".
// paint(ctx, alt) draws the picture; `alt` holds the changed difference ids.

import {
  SCENE_W, SCENE_H, sky, circle, ellipse, rect, roundRect, poly, line,
  glow, cloud, pine, lantern, seeded, flower, bird,
} from './art.js';

export const GARDEN_DIFFS = [
  { id: 'blossom', x: 128, y: 118, r: 38, label: 'One blossom cluster turned white' },
  { id: 'smoke', x: 474, y: 158, r: 32, label: 'The chimney smoke stopped' },
  { id: 'butterfly', x: 322, y: 238, r: 28, label: 'A butterfly fluttered off' },
  { id: 'round-window', x: 498, y: 292, r: 30, label: 'The round window went dark' },
  { id: 'sunflower', x: 562, y: 368, r: 30, label: 'A sunflower grew by the fence' },
  { id: 'bridge-lantern', x: 306, y: 414, r: 30, label: 'The bridge lantern changed colour' },
  { id: 'stone-lantern', x: 92, y: 438, r: 32, label: 'The stone lantern went out' },
  { id: 'koi', x: 196, y: 502, r: 34, label: 'The orange koi turned white' },
  { id: 'frog', x: 428, y: 500, r: 30, label: 'The frog hopped away' },
  { id: 'teapot', x: 528, y: 462, r: 32, label: 'The teapot left the table' },
];

function cherryTree(ctx, alt) {
  // Gnarled trunk leaning over the pond.
  ctx.strokeStyle = '#4a3628';
  ctx.lineCap = 'round';
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(96, 430);
  ctx.quadraticCurveTo(104, 330, 128, 238);
  ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(124, 258);
  ctx.quadraticCurveTo(180, 206, 238, 188);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(118, 286);
  ctx.quadraticCurveTo(66, 238, 40, 196);
  ctx.stroke();
  const clusters = [
    [128, 118, 58], [66, 168, 44], [196, 142, 50], [252, 182, 38],
    [104, 196, 46], [168, 88, 40], [36, 118, 34],
  ];
  clusters.forEach(([x, y, r], i) => {
    const white = alt.has('blossom') && i === 0;
    const rnd = seeded(x * 3 + y);
    for (let j = 0; j < 26; j++) {
      const a = rnd() * Math.PI * 2;
      const d = rnd() * r;
      circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.72, 9 + rnd() * 10,
        white ? (j % 3 ? '#f6f1e7' : '#e9e2d2') : (j % 3 ? '#f2a7bb' : '#e88ca0'));
    }
  });
  // Fallen petals drifting down.
  const petals = seeded(23);
  for (let i = 0; i < 34; i++) {
    ellipse(ctx, 30 + petals() * 280, 170 + petals() * 250, 4.6, 2.8, 'rgba(246,190,205,0.85)');
  }
}

function cabin(ctx, alt) {
  rect(ctx, 408, 268, 168, 128, '#e6d3ae');
  rect(ctx, 408, 268, 20, 128, '#d9bf92');
  for (let x = 428; x < 576; x += 24) line(ctx, x, 268, x, 396, 'rgba(150,118,74,0.4)', 2.4);
  // Tiled roof with upturned eaves.
  poly(ctx, [[392, 276], [492, 206], [592, 276], [566, 276], [492, 226], [418, 276]], '#4a5d6b');
  for (let i = 0; i < 7; i++) {
    line(ctx, 424 + i * 23, 268 - Math.abs(i - 3) * -2, 492 + (i - 3) * 9, 220, 'rgba(30,42,52,0.45)', 2.4);
  }
  circle(ctx, 492, 202, 8, '#c96f4a');
  // Chimney and its smoke curls.
  rect(ctx, 458, 196, 24, 42, '#8a6a52');
  rect(ctx, 454, 190, 32, 10, '#6f5340');
  if (!alt.has('smoke')) {
    const rnd = seeded(8);
    for (let i = 0; i < 6; i++) {
      ctx.globalAlpha = 0.5 - i * 0.06;
      circle(ctx, 470 + i * 7 + rnd() * 5, 176 - i * 15, 8 + i * 3.4, '#eef2f2');
    }
    ctx.globalAlpha = 1;
  }
  // Round window, sliding door and porch.
  circle(ctx, 498, 292, 21, alt.has('round-window') ? '#33415c' : '#ffd98a');
  ctx.strokeStyle = '#6f5340';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(498, 292, 21, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 477, 292, 519, 292, '#6f5340', 3);
  line(ctx, 498, 271, 498, 313, '#6f5340', 3);
  rect(ctx, 424, 306, 46, 90, '#f0e2c4');
  rect(ctx, 424, 306, 46, 90, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#8a6a52';
  ctx.lineWidth = 3;
  ctx.strokeRect(424, 306, 46, 90);
  line(ctx, 447, 306, 447, 396, '#8a6a52', 3);
  rect(ctx, 398, 396, 188, 12, '#8a6a52');
  rect(ctx, 404, 408, 10, 22, '#6f5340');
  rect(ctx, 568, 408, 10, 22, '#6f5340');
  lantern(ctx, 548, 330, 13, '#e4572e', true);
  line(ctx, 548, 300, 548, 318, '#6f5340', 2.4);
}

function bridge(ctx, alt) {
  // Arched red bridge over the pond.
  ctx.strokeStyle = '#b5453c';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.arc(306, 512, 118, Math.PI * 1.14, Math.PI * 1.86);
  ctx.stroke();
  ctx.strokeStyle = '#93362f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(306, 512, 104, Math.PI * 1.14, Math.PI * 1.86);
  ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.16 + i * 0.085);
    const x = 306 + Math.cos(a) * 118;
    const y = 512 + Math.sin(a) * 118;
    line(ctx, x, y - 4, x, y - 34, '#a03d35', 5);
    circle(ctx, x, y - 37, 4.6, '#5d3a2e');
  }
  ctx.strokeStyle = '#b5453c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(306, 512, 130, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  // Lantern at the crown of the bridge.
  line(ctx, 306, 382, 306, 400, '#5d3a2e', 4);
  lantern(ctx, 306, 414, 15, alt.has('bridge-lantern') ? '#3d8e8c' : '#e4572e', true);
}

function pond(ctx, alt) {
  ellipse(ctx, 306, 512, 252, 52, '#5f96a8');
  ellipse(ctx, 306, 506, 238, 46, '#79b2c2');
  const rnd = seeded(53);
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.16 + rnd() * 0.3;
    rect(ctx, 90 + rnd() * 430, 478 + rnd() * 62, 10 + rnd() * 26, 2.2, '#eaf6fb');
  }
  ctx.globalAlpha = 1;
  // Koi gliding under the surface.
  const koi = (x, y, colour, flip) => {
    ellipse(ctx, x, y, 24, 8.5, colour);
    poly(ctx, [[x - 22 * flip, y], [x - 38 * flip, y - 10], [x - 36 * flip, y + 10]], colour);
    circle(ctx, x + 8 * flip, y - 2, 4.4, 'rgba(255,255,255,0.75)');
    circle(ctx, x + 17 * flip, y - 1, 2, '#26304a');
  };
  koi(196, 502, alt.has('koi') ? '#f2ede0' : '#e4572e', 1);
  koi(356, 528, '#f2c14e', -1);
  koi(118, 530, '#e88ca0', 1);
  // Lily pads, one with the frog.
  const pad = (x, y, r) => {
    ctx.fillStyle = '#4e8a5a';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r, 0.35, Math.PI * 2 - 0.35);
    ctx.closePath();
    ctx.fill();
  };
  pad(428, 506, 27);
  pad(472, 524, 19);
  pad(150, 478, 17);
  flower(ctx, 468, 516, 1.1, '#f2a7bb', '#f2c14e');
  if (!alt.has('frog')) {
    ellipse(ctx, 428, 498, 14, 10, '#6fae4e');
    circle(ctx, 420, 488, 6, '#6fae4e');
    circle(ctx, 436, 488, 6, '#6fae4e');
    circle(ctx, 420, 487, 2.6, '#ffffff');
    circle(ctx, 436, 487, 2.6, '#ffffff');
    circle(ctx, 420, 487, 1.4, '#26304a');
    circle(ctx, 436, 487, 1.4, '#26304a');
    ellipse(ctx, 428, 503, 8, 5.5, '#cfe3a8');
  }
}

export function paintGarden(ctx, alt) {
  sky(ctx, [[0, '#a8d4e6'], [0.5, '#d8ecd9'], [0.8, '#f2e8c8']]);
  cloud(ctx, 330, 56, 0.8, 'rgba(255,255,255,0.9)');
  cloud(ctx, 520, 84, 0.6, 'rgba(255,255,255,0.85)');
  bird(ctx, 392, 110, 0.7, '#5b7a94');

  // Layered misty mountains.
  poly(ctx, [[0, 300], [120, 168], [250, 300]], '#7d9db0');
  poly(ctx, [[150, 300], [320, 138], [480, 300]], '#67879c');
  poly(ctx, [[380, 300], [512, 182], [612, 300]], '#7d9db0');
  poly(ctx, [[296, 168], [320, 138], [346, 168], [330, 158], [318, 172], [306, 158]], '#f4f8f8');
  ctx.globalAlpha = 0.35;
  rect(ctx, 0, 252, SCENE_W, 34, '#eef6f2');
  ctx.globalAlpha = 1;

  // Garden ground and bamboo fence.
  rect(ctx, 0, 300, SCENE_W, SCENE_H - 300, '#7fae6a');
  rect(ctx, 0, 300, SCENE_W, 46, '#8fbc76');
  const grass = seeded(61);
  for (let i = 0; i < 90; i++) {
    const x = grass() * SCENE_W;
    const y = 356 + grass() * 190;
    line(ctx, x, y, x + 3, y - 9, 'rgba(62,110,58,0.55)', 2);
  }
  for (let x = 352; x < 612; x += 17) {
    rect(ctx, x, 330, 9, 76, '#c9b078');
    rect(ctx, x, 346, 9, 4, '#a8905c');
    rect(ctx, x, 378, 9, 4, '#a8905c');
  }
  rect(ctx, 348, 352, 264, 6, '#8a744a');
  rect(ctx, 348, 388, 264, 6, '#8a744a');

  pine(ctx, 352, 356, 1.15, '#3e6e4e');
  pine(ctx, 44, 366, 0.9, '#487a56');
  cabin(ctx, alt);
  cherryTree(ctx, alt);

  // Butterfly over the flower bed.
  if (!alt.has('butterfly')) {
    ellipse(ctx, 313, 232, 11, 7, '#8e5ea2');
    ellipse(ctx, 331, 232, 11, 7, '#a87bb5');
    ellipse(ctx, 315, 245, 8, 5.5, '#7d4f92');
    ellipse(ctx, 329, 245, 8, 5.5, '#8e5ea2');
    ellipse(ctx, 322, 239, 3, 10, '#33304a');
    line(ctx, 322, 230, 314, 220, '#33304a', 1.8);
    line(ctx, 322, 230, 330, 220, '#33304a', 1.8);
  }
  const bed = seeded(71);
  for (let i = 0; i < 26; i++) {
    const x = 252 + bed() * 150;
    const y = 384 + bed() * 44;
    line(ctx, x, y + 12, x, y, '#4e8a5a', 2.2);
    flower(ctx, x, y, 0.95, ['#e4572e', '#f2c14e', '#e88ca0', '#ffffff'][i % 4], '#e9a13b');
  }

  // Sunflower by the fence (only in the changed picture).
  if (alt.has('sunflower')) {
    line(ctx, 562, 428, 562, 382, '#4e8a5a', 5);
    ellipse(ctx, 548, 408, 13, 6, '#5b9e68');
    ellipse(ctx, 576, 398, 13, 6, '#5b9e68');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(ctx, 562 + Math.cos(a) * 17, 368 + Math.sin(a) * 17, 9, 5, '#f2c14e');
    }
    circle(ctx, 562, 368, 13, '#7a4a2e');
  }

  pond(ctx, alt);
  bridge(ctx, alt);

  // Stone lantern on the near bank.
  const lit = !alt.has('stone-lantern');
  rect(ctx, 84, 468, 16, 34, '#8d99ae');
  roundRect(ctx, 74, 436, 36, 34, 5, '#9db2c6');
  rect(ctx, 82, 444, 20, 18, lit ? '#ffd98a' : '#4a5568');
  if (lit) glow(ctx, 92, 453, 44, 'rgba(255,205,110,0.5)');
  poly(ctx, [[66, 438], [92, 416], [118, 438]], '#74829a');
  circle(ctx, 92, 412, 6, '#8d99ae');
  rect(ctx, 72, 500, 40, 9, '#74829a');

  // Tea table in the near corner.
  ellipse(ctx, 528, 512, 62, 13, 'rgba(52,84,50,0.35)');
  roundRect(ctx, 478, 478, 100, 12, 5, '#8a5a36');
  rect(ctx, 488, 490, 9, 34, '#6b4426');
  rect(ctx, 558, 490, 9, 34, '#6b4426');
  if (!alt.has('teapot')) {
    ellipse(ctx, 528, 464, 21, 15, '#3d6e9e');
    circle(ctx, 528, 448, 6, '#35628e');
    poly(ctx, [[546, 458], [564, 448], [548, 470]], '#35628e');
    ctx.strokeStyle = '#35628e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(505, 462, 11, Math.PI * 0.5, Math.PI * 1.55);
    ctx.stroke();
    ctx.globalAlpha = 0.55;
    circle(ctx, 562, 440, 5, '#ffffff');
    circle(ctx, 568, 430, 7, '#ffffff');
    ctx.globalAlpha = 1;
  }
  roundRect(ctx, 492, 466, 17, 12, 3, '#f6efdd');
  roundRect(ctx, 548, 466, 17, 12, 3, '#f6efdd');

  // Stepping stones to the bridge.
  for (const [x, y, r] of [[168, 542, 26], [226, 526, 22], [150, 512, 19]]) {
    ellipse(ctx, x, y, r, r * 0.36, '#9db2c6');
    ellipse(ctx, x - 4, y - 3, r * 0.7, r * 0.24, '#b9cbdc');
  }
}
