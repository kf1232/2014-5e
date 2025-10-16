/**
 * @fileoverview Halfling (Lightfoot) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Lightfoot Halfling subrace
 * @type {Subrace}
 */
export const HalflingLightfoot = {
  id: 'halfling-lightfoot',
  name: 'Halfling (Lightfoot)',
  parentRace: 'halfling',
  source: 'PHB',
  page: 28,
  description: 'As a lightfoot halfling, you can easily hide from notice, even using other people as cover. You\'re inclined to be affable and get along well with others. In the Forgotten Realms, lightfoot halflings have spread the farthest and thus are the most common variety. Lightfoots are more prone to wanderlust than other halflings, and often dwell alongside other races or take up a nomadic life. In the world of Greyhawk, these halflings are called hairfeet or tallfellows.',
  abilityScoreIncrease: abilityIncrease({
    charisma: 1
  }),
  traits: [
    {
      name: 'Naturally Stealthy',
      type: 'passive',
      description: 'You can attempt to hide even when you are obscured only by a creature that is at least one size larger than you.'
    }
  ]
};

export default HalflingLightfoot;

