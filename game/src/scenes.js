// scenes.js — the four picture pairs, in campaign order.
// Difficulty rises: 8 differences to find, then 9, 10 and 10, and the
// later scenes hide them in busier, darker pictures.

import { paintHarbour, HARBOUR_DIFFS } from './scene-harbour.js';
import { paintMarket, MARKET_DIFFS } from './scene-market.js';
import { paintGarden, GARDEN_DIFFS } from './scene-garden.js';
import { paintObservatory, OBSERVATORY_DIFFS } from './scene-observatory.js';

export const SCENES = [
  {
    id: 'harbour',
    title: 'Lantern Harbour at Dusk',
    subtitle: 'A lighthouse, three boats and one wandering cat.',
    paint: paintHarbour,
    diffs: HARBOUR_DIFFS,
    parSeconds: 150,
    accent: '#f28c4e',
  },
  {
    id: 'market',
    title: 'Morning Market in Bell Square',
    subtitle: 'Bunting, balloons and a duck in the fountain.',
    paint: paintMarket,
    diffs: MARKET_DIFFS,
    parSeconds: 180,
    accent: '#e4572e',
  },
  {
    id: 'garden',
    title: 'The Tea Garden After Rain',
    subtitle: 'Blossom, koi and a frog with somewhere to be.',
    paint: paintGarden,
    diffs: GARDEN_DIFFS,
    parSeconds: 210,
    accent: '#5b9e68',
  },
  {
    id: 'observatory',
    title: 'The Observatory on Owl Hill',
    subtitle: 'A comet, an owl and one sheep too many.',
    paint: paintObservatory,
    diffs: OBSERVATORY_DIFFS,
    parSeconds: 240,
    accent: '#8fa8e8',
  },
];

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || SCENES[0];
}
