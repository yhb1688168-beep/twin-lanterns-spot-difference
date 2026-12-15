// scene-harbour.js — Scene 1: "Lantern Harbour at Dusk".
// paint(ctx, alt) draws the picture; `alt` is the set of difference ids
// that are changed in this panel (empty for the left-hand picture).

import {
  SCENE_W, SCENE_H, sky, circle, ring, ellipse, rect, roundRect, poly, line,
  glow, stars, cloud, house, cat, lantern, bird, seeded,
} from './art.js';

export const HARBOUR_DIFFS = [
  { id: 'moon', x: 512, y: 76, r: 42, label: 'The moon lost a bite' },
  { id: 'lighthouse-band', x: 84, y: 202, r: 32, label: 'The lighthouse band changed colour' },
  { id: 'gull', x: 262, y: 84, r: 28, label: 'A gull flew away' },
  { id: 'sail-stripe', x: 324, y: 322, r: 36, label: 'The big sail lost its stripe' },
  { id: 'window', x: 470, y: 398, r: 28, label: 'A harbour window went dark' },
  { id: 'lantern', x: 176, y: 448, r: 30, label: 'One quay lantern went out' },
  { id: 'cat', x: 536, y: 500, r: 32, label: 'The crate cat wandered off' },
  { id: 'barrels', x: 104, y: 508, r: 34, label: 'A barrel rolled away' },
];

function lighthouse(ctx, alt) {
  // Rocky point and the tower itself.
  poly(ctx, [[8, 392], [52, 348], [118, 348], [156, 392]], '#3d4457');
  poly(ctx, [[30, 392], [66, 362], [104, 362], [132, 392]], '#4a5268');
  const band = alt.has('lighthouse-band') ? '#1f8a8c' : '#d64545';
  const bands = ['#f3ead8', band, '#f3ead8', band, '#f3ead8'];
  for (let i = 0; i < bands.length; i++) {
    const y = 176 + i * 36;
    const inset = i * 2.2;
    poly(ctx, [
      [58 + inset, y + 36], [64 + inset, y], [104 - inset, y], [110 - inset, y + 36],
    ], bands[i]);
  }
  rect(ctx, 76, 300, 16, 24, '#33415c'); // tower door
  circle(ctx, 84, 232, 6, '#ffd98a'); // tower window
  // Lamp room and roof.
  rect(ctx, 62, 146, 44, 30, '#2c3550');
  rect(ctx, 70, 152, 28, 18, '#ffe9a8');
  glow(ctx, 84, 161, 52, 'rgba(255,214,120,0.55)');
  poly(ctx, [[56, 148], [84, 118], [112, 148]], '#26304a');
  circle(ctx, 84, 114, 5, '#d64545');
  // The sweeping beam.
  ctx.globalAlpha = 0.16;
  poly(ctx, [[98, 154], [330, 104], [330, 150], [98, 170]], '#ffe9a8');
  ctx.globalAlpha = 1;
}

function sailboat(ctx, x, y, scale, alt) {
  // Hull, mast, sails and rigging for the big boat mid-harbour.
  poly(ctx, [[x - 62 * scale, y], [x + 62 * scale, y], [x + 44 * scale, y + 26 * scale],
    [x - 40 * scale, y + 26 * scale]], '#7a4a2e');
  rect(ctx, x - 62 * scale, y - 6 * scale, 124 * scale, 8 * scale, '#96603c');
  line(ctx, x, y - 6 * scale, x, y - 138 * scale, '#5b4030', 4 * scale);
  // Main sail (right of mast) with its stripe.
  poly(ctx, [[x + 5 * scale, y - 132 * scale], [x + 5 * scale, y - 14 * scale],
    [x + 56 * scale, y - 14 * scale]], '#f6efdd');
  if (!alt.has('sail-stripe')) {
    poly(ctx, [[x + 5 * scale, y - 74 * scale], [x + 5 * scale, y - 50 * scale],
      [x + 31 * scale, y - 50 * scale], [x + 20 * scale, y - 74 * scale]], '#d64545');
  }
  // Fore sail (left of mast).
  poly(ctx, [[x - 5 * scale, y - 124 * scale], [x - 5 * scale, y - 14 * scale],
    [x - 48 * scale, y - 14 * scale]], '#eadfc6');
  poly(ctx, [[x, y - 138 * scale], [x + 26 * scale, y - 130 * scale],
    [x, y - 121 * scale]], '#e9a13b');
  line(ctx, x, y - 136 * scale, x - 58 * scale, y - 4 * scale, 'rgba(40,35,50,0.6)', 1.6);
  line(ctx, x, y - 136 * scale, x + 58 * scale, y - 4 * scale, 'rgba(40,35,50,0.6)', 1.6);
  circle(ctx, x - 30 * scale, y + 8 * scale, 5 * scale, '#ffd98a');
  circle(ctx, x + 2 * scale, y + 8 * scale, 5 * scale, '#ffd98a');
  circle(ctx, x + 34 * scale, y + 8 * scale, 5 * scale, '#ffd98a');
}

function fishingBoat(ctx, x, y, scale, hullColour) {
  poly(ctx, [[x - 44 * scale, y], [x + 44 * scale, y], [x + 30 * scale, y + 18 * scale],
    [x - 28 * scale, y + 18 * scale]], hullColour);
  rect(ctx, x - 44 * scale, y - 5 * scale, 88 * scale, 7 * scale, '#e8dcc2');
  line(ctx, x - 6 * scale, y - 4 * scale, x - 6 * scale, y - 62 * scale, '#5b4030', 3 * scale);
  poly(ctx, [[x - 3 * scale, y - 60 * scale], [x - 3 * scale, y - 10 * scale],
    [x + 30 * scale, y - 10 * scale]], '#dfe9ee');
  lantern(ctx, x + 30 * scale, y - 26 * scale, 9 * scale, '#f2b04e', true);
  circle(ctx, x - 24 * scale, y - 12 * scale, 7 * scale, '#33415c'); // fisher's head
  poly(ctx, [[x - 32 * scale, y - 16 * scale], [x - 16 * scale, y - 16 * scale],
    [x - 24 * scale, y - 26 * scale]], '#e9a13b'); // sou'wester hat
}

export function paintHarbour(ctx, alt) {
  sky(ctx, [[0, '#1d2a52'], [0.42, '#4a4a7d'], [0.62, '#c96f4a'], [0.72, '#e9a13b']]);
  stars(ctx, 41, 70, 210, '#ffeec2');
  cloud(ctx, 150, 66, 0.9, 'rgba(70,64,110,0.85)');
  cloud(ctx, 372, 44, 0.7, 'rgba(84,72,118,0.8)');
  cloud(ctx, 452, 128, 0.55, 'rgba(120,84,104,0.75)');

  // Moon: full on the left, a crescent on the right.
  glow(ctx, 512, 76, 74, 'rgba(255,238,190,0.4)');
  circle(ctx, 512, 76, 31, '#f7ecc8');
  circle(ctx, 500, 66, 6, '#e6d5a8');
  circle(ctx, 522, 88, 4.5, '#e6d5a8');
  if (alt.has('moon')) circle(ctx, 530, 66, 27, '#2a3560');

  // Gulls over the water.
  bird(ctx, 214, 108, 1.15, '#e8e2d2');
  if (!alt.has('gull')) bird(ctx, 262, 84, 0.9, '#e8e2d2');
  bird(ctx, 318, 128, 0.8, '#d8d2c2');
  bird(ctx, 150, 150, 0.75, '#d8d2c2');

  // Distant headland and town silhouette.
  poly(ctx, [[0, 336], [150, 292], [320, 322], [470, 288], [612, 326], [612, 356], [0, 356]], '#3a3f63');
  const rnd = seeded(7);
  for (let i = 0; i < 26; i++) {
    const x = 170 + rnd() * 430;
    const y = 306 + rnd() * 26;
    rect(ctx, x, y, 3.4, 4.6, rnd() > 0.4 ? '#ffd98a' : '#5a6288');
  }

  // Sea with moon glitter.
  const sea = ctx.createLinearGradient(0, 344, 0, 478);
  sea.addColorStop(0, '#7d5a63');
  sea.addColorStop(0.25, '#3d4a75');
  sea.addColorStop(1, '#24365e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 344, SCENE_W, 134);
  const glitter = seeded(99);
  for (let i = 0; i < 90; i++) {
    const x = glitter() * SCENE_W;
    const y = 352 + glitter() * 118;
    const nearMoon = Math.max(0, 1 - Math.abs(x - 512) / 190);
    ctx.globalAlpha = 0.14 + nearMoon * 0.5 * glitter();
    rect(ctx, x, y, 8 + glitter() * 22, 2.2, nearMoon > 0.45 ? '#ffe2a0' : '#aebfe0');
  }
  ctx.globalAlpha = 1;

  lighthouse(ctx, alt);
  sailboat(ctx, 296, 392, 1.06, alt);
  fishingBoat(ctx, 168, 430, 0.92, '#2e6f73');
  fishingBoat(ctx, 486, 438, 0.78, '#8c4a56');

  // Harbour houses along the quay, right side.
  house(ctx, 398, 392, 62, 82, '#8a5a44', '#4a3550', [0, 1]);
  house(ctx, 466, 380, 70, 94, '#a06a4a', '#5d3a4a', alt.has('window') ? [1] : [0, 1]);
  house(ctx, 542, 396, 58, 78, '#7d5a63', '#3d3555', [0]);

  // Quay foreground: stone slabs and a mooring rope.
  rect(ctx, 0, 474, SCENE_W, SCENE_H - 474, '#4e4a5e');
  rect(ctx, 0, 474, SCENE_W, 8, '#655f78');
  const slabs = seeded(5);
  ctx.strokeStyle = 'rgba(30,28,44,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const x = i * 74 + slabs() * 12;
    line(ctx, x, 486, x - 14, 560, 'rgba(30,28,44,0.45)', 2);
  }
  line(ctx, 0, 516, SCENE_W, 510, 'rgba(30,28,44,0.4)', 2);

  // Lantern posts along the quay.
  for (const [x, id] of [[64, null], [176, 'lantern'], [292, null], [392, null]]) {
    rect(ctx, x - 3, 448, 6, 58, '#33304a');
    line(ctx, x, 448, x, 434, '#33304a', 4);
    const out = id !== null && alt.has(id);
    lantern(ctx, x, 448, 15, out ? '#6b6f7d' : '#f28c4e', !out);
  }

  // Crates and barrels, bottom left.
  roundRect(ctx, 34, 502, 52, 46, 4, '#96603c');
  line(ctx, 34, 502, 86, 548, '#7a4a2e', 4);
  line(ctx, 86, 502, 34, 548, '#7a4a2e', 4);
  const barrel = (x, y) => {
    ellipse(ctx, x, y, 17, 24, '#7d5233');
    rect(ctx, x - 17, y - 12, 34, 5, '#4a3628');
    rect(ctx, x - 17, y + 8, 34, 5, '#4a3628');
    ellipse(ctx, x, y - 23, 15, 5, '#96603c');
  };
  barrel(112, 524);
  if (!alt.has('barrels')) barrel(146, 530);
  barrel(84, 536);

  // Coiled rope, fish baskets and the harbour cat.
  ring(ctx, 248, 528, 20, '#c9a86a', 6);
  ring(ctx, 248, 528, 11, '#b08d4f', 5);
  poly(ctx, [[322, 540], [366, 540], [358, 512], [330, 512]], '#8a6a42');
  ellipse(ctx, 344, 512, 17, 6, '#b8c8d4');
  roundRect(ctx, 500, 508, 66, 42, 4, '#7d5233');
  line(ctx, 500, 508, 566, 550, '#5f3d24', 4);
  line(ctx, 566, 508, 500, 550, '#5f3d24', 4);
  if (!alt.has('cat')) cat(ctx, 536, 508, 1.05, '#2b2b38');
  ellipse(ctx, 436, 538, 30, 9, 'rgba(20,18,34,0.35)');
  lantern(ctx, 436, 522, 13, '#e4572e', true);
}
