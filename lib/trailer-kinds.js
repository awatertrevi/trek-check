/**
 * Which trailer the illustrations draw. The order is the order of the <g> branches in
 * components/SceneTrailer.vue.
 */
export const TRAILER_KINDS = ['caravan', 'open', 'closed', 'boat', 'horse'];

/**
 * Picks a trailer for the hero scene, so every page load shows another one.
 * @param {() => number} random - Returns a number in [0, 1); injectable for tests
 * @returns {string} One of TRAILER_KINDS
 */
export function randomTrailerKind(random = Math.random) {
  const index = Math.min(TRAILER_KINDS.length - 1, Math.floor(random() * TRAILER_KINDS.length));
  return TRAILER_KINDS[index];
}

/**
 * Maps the RDW "inrichting" (body type) of a trailer to the illustration closest to it.
 * Horse trailers are registered as "veewagen" (livestock trailer).
 * @param {string} inrichting - e.g. "caravan", "open wagen", "voor vervoer boten"
 * @returns {string} One of TRAILER_KINDS; "closed" when nothing matches
 */
export function trailerKindFor(inrichting) {
  const body = (inrichting || '').toLowerCase();
  if (body.includes('caravan') || body.includes('kampeer')) return 'caravan';
  if (body.includes('boten') || body.includes('boot')) return 'boat';
  if (body.includes('vee')) return 'horse';
  if (['open', 'kipper', 'zijschot', 'laadvloer', 'vervoer voertuigen'].some((word) => body.includes(word))) return 'open';
  return 'closed';
}
