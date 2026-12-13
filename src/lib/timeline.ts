import {createRemap, type Beat} from './timeRemap';
import {DURATION} from './frames';
import {clamp, easeOutCubic, range} from './math';

/**
 * The whole page is one campaign move: hero → Atelier Tote → Town Satchel →
 * Field Backpack → a fast rewind back to the opening composition. `u` is
 * scroll progress through the pinned stage.
 *
 * The first bag holds through 10 seconds, followed by a five-second hold for
 * each of the other silhouettes.
 */

const END = DURATION;

export const BEATS: Beat[] = [
  [0, 0],
  [0.055, 0], // hero holds while its type blurs away
  [0.17, 5], // ease into the first silhouette
  [0.25, 10], // move to the Town Satchel
  [0.39, 10], // hold — card 02
  [0.49, 15], // move to the Field Backpack
  [0.63, 15], // hold — card 03
  [0.73, END], // settle on the final silhouette
  [0.87, END], // hold — card 03
  [0.955, 0], // rewind to the wide shot
  [1, 0],
];

export const REMAP = createRemap(BEATS, DURATION);

export type CardWindow = {inA: number; inB: number; outA: number; outB: number; side: 'left' | 'right'};

export const CARDS: CardWindow[] = [
  {inA: 0.262, inB: 0.296, outA: 0.362, outB: 0.388, side: 'left'},
  {inA: 0.502, inB: 0.536, outA: 0.602, outB: 0.628, side: 'right'},
  {inA: 0.742, inB: 0.776, outA: 0.842, outB: 0.868, side: 'left'},
];

/** 0 → 1 as the card slides in (eased out), 1 → 0 as it leaves (eased in). */
export function cardAmount(u: number, w: CardWindow): number {
  if (u <= w.inA || u >= w.outB) return 0;
  if (u < w.inB) return easeOutCubic(range(u, w.inA, w.inB));
  if (u <= w.outA) return 1;
  const t = range(u, w.outA, w.outB);
  return 1 - t * t * t;
}

/** How far through a card's hold we are (for the slow drift-in while it's open). */
export const holdAmount = (u: number, w: CardWindow) => clamp((u - w.inA) / (w.outB - w.inA));

/** Hero copy out, outro copy in. */
export const HERO_OUT: [number, number] = [0.006, 0.07];
export const OUTRO_IN: [number, number] = [0.93, 0.975];
