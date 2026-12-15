// input.js — mouse and keyboard, translated into game actions.
// The mouse carries the magnifying lens; the keyboard moves a dashed
// cursor that mirrors on both pictures. Either can mark a difference.

import { panelAt, buttonsFor, PANEL_X, PANEL_Y } from './render.js';
import { SCENE_W, SCENE_H } from './art.js';

export function attachInput(canvas, state, actions) {
  function toView(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = toView(event);
    state.pointer = point;
    state.cursor.visible = false;
    const button = buttonsFor(state).find((b) =>
      point.x >= b.x && point.x < b.x + b.w && point.y >= b.y && point.y < b.y + b.h);
    state.hoverButton = button ? button.id : null;
    canvas.style.cursor = button || panelAt(point.x, point.y) ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    state.pointer = null;
    state.hoverButton = null;
  });

  canvas.addEventListener('click', (event) => {
    const point = toView(event);
    const button = buttonsFor(state).find((b) =>
      point.x >= b.x && point.x < b.x + b.w && point.y >= b.y && point.y < b.y + b.h);
    if (button) {
      actions.button(button.id);
      return;
    }
    if (state.screen !== 'play') return;
    const hit = panelAt(point.x, point.y);
    if (hit) actions.guess(hit.sx, hit.sy, hit.side);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'm') {
      actions.toggleMute();
      return;
    }
    if (state.screen === 'menu') {
      const index = ['1', '2', '3', '4'].indexOf(key);
      if (index >= 0) actions.button(`scene:${index}`);
      return;
    }
    if (key === 'escape') {
      actions.button('menu');
      return;
    }
    if (state.screen === 'win') {
      if (key === 'enter' || key === ' ') actions.button('next');
      if (key === 'r') actions.button('replay');
      return;
    }
    if (key === 'h') {
      actions.button('hint');
      return;
    }
    if (key === 'r') {
      actions.button('restart');
      return;
    }
    const step = event.shiftKey ? 42 : 16;
    const cursor = state.cursor;
    let moved = true;
    if (key === 'arrowleft' || key === 'a') cursor.x -= step;
    else if (key === 'arrowright' || key === 'd') cursor.x += step;
    else if (key === 'arrowup' || key === 'w') cursor.y -= step;
    else if (key === 'arrowdown' || key === 's') cursor.y += step;
    else if (key === 'tab') cursor.side = 1 - cursor.side;
    else moved = false;
    if (moved) {
      event.preventDefault();
      cursor.x = Math.max(8, Math.min(SCENE_W - 8, cursor.x));
      cursor.y = Math.max(8, Math.min(SCENE_H - 8, cursor.y));
      cursor.visible = true;
      state.pointer = null;
      return;
    }
    if ((key === 'enter' || key === ' ') && cursor.visible) {
      event.preventDefault();
      actions.guess(cursor.x, cursor.y, cursor.side);
    }
  });

  // Keep the lens honest when the window is resized mid-hover.
  window.addEventListener('resize', () => {
    state.pointer = null;
  });

  return { PANEL_X, PANEL_Y };
}
