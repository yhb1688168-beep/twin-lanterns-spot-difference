// engine.js — the rules of Twin Lanterns, with no drawing in sight.
// A run is one scene: find every difference before mistakes and hints
// eat the score. Clicking either picture counts; the nearest unfound
// difference inside its radius wins, anything else is a miss.

export const HINTS_PER_SCENE = 3;
export const POINTS_PER_FIND = 250;
export const MISS_PENALTY = 60;
export const HINT_PENALTY = 90;

export function newRun(scene, now) {
  return {
    scene,
    found: new Set(),
    foundOrder: [],
    misses: [],
    hintsLeft: HINTS_PER_SCENE,
    hintTarget: null,
    hintUntil: 0,
    score: 0,
    startedAt: now,
    finishedAt: null,
    lastFindAt: 0,
    streak: 0,
    bestStreak: 0,
    message: 'Find every difference — click either picture.',
    messageUntil: now + 4200,
  };
}

export function remaining(run) {
  return run.scene.diffs.length - run.found.size;
}

export function elapsedSeconds(run, now) {
  const end = run.finishedAt ?? now;
  return Math.max(0, (end - run.startedAt) / 1000);
}

// One guess at scene coordinates (x, y). Returns what happened so the
// caller can play the right sound and burst of sparks.
export function guess(run, x, y, now) {
  if (run.finishedAt !== null) return { kind: 'done' };
  let best = null;
  let bestDistance = Infinity;
  for (const diff of run.scene.diffs) {
    if (run.found.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  if (best === null) {
    run.misses.push({ x, y, at: now });
    run.score = Math.max(0, run.score - MISS_PENALTY);
    run.streak = 0;
    run.message = `Not there — a miss costs ${MISS_PENALTY} points.`;
    run.messageUntil = now + 2200;
    return { kind: 'miss', x, y };
  }
  run.found.add(best.id);
  run.foundOrder.push(best.id);
  run.streak = now - run.lastFindAt < 9000 ? run.streak + 1 : 1;
  run.bestStreak = Math.max(run.bestStreak, run.streak);
  run.lastFindAt = now;
  const streakBonus = Math.max(0, run.streak - 1) * 40;
  run.score += POINTS_PER_FIND + streakBonus;
  if (run.hintTarget === best.id) run.hintTarget = null;
  const left = remaining(run);
  run.message = left === 0
    ? 'That was the last one!'
    : `${best.label}. ${left} to go.`;
  run.messageUntil = now + 3400;
  if (left === 0) {
    run.finishedAt = now;
    run.score += timeBonus(run, now);
  }
  return { kind: 'find', diff: best, streak: run.streak, left };
}

// A hint rings one unfound difference for a few seconds. It picks the
// difference the player has been staring past longest — in practice the
// first unfound one in scene order, which reads as fair.
export function useHint(run, now) {
  if (run.finishedAt !== null || run.hintsLeft <= 0) return null;
  const target = run.scene.diffs.find((diff) => !run.found.has(diff.id));
  if (!target) return null;
  run.hintsLeft -= 1;
  run.score = Math.max(0, run.score - HINT_PENALTY);
  run.hintTarget = target.id;
  run.hintUntil = now + 3600;
  run.message = `Hint: look inside the pulsing ring. (-${HINT_PENALTY})`;
  run.messageUntil = now + 3000;
  return target;
}

export function timeBonus(run, now) {
  const seconds = elapsedSeconds(run, now);
  return Math.max(0, Math.round((run.scene.parSeconds - seconds) * 4));
}

// S/A/B/C grade from time against par, misses and hints spent.
export function grade(run, now) {
  const seconds = elapsedSeconds(run, now);
  const hintsSpent = HINTS_PER_SCENE - run.hintsLeft;
  let points = 100;
  points -= Math.max(0, (seconds - run.scene.parSeconds * 0.55)) * 0.22;
  points -= run.misses.length * 6;
  points -= hintsSpent * 9;
  if (points >= 88) return 'S';
  if (points >= 70) return 'A';
  if (points >= 48) return 'B';
  return 'C';
}

export function starsFor(gradeLetter) {
  return { S: 3, A: 3, B: 2, C: 1 }[gradeLetter] ?? 0;
}

export function formatClock(seconds) {
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}
