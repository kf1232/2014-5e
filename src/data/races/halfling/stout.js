/**
 * @fileoverview Halfling (Stout) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Stout Halfling subrace
 * @type {Subrace}
 */
export const HalflingStout = {
  id: 'halfling-stout',
  name: 'Halfling (Stout)',
  parentRace: 'halfling',
  source: 'PHB',
  page: 28,
  description: 'As a stout halfling, you\'re hardier than average and have some resistance to poison. Some say that stouts have dwarven blood. In the Forgotten Realms, these halflings are called stronghearts, and they\'re most common in the south.',
  abilityScoreIncrease: abilityIncrease({
    constitution: 1
  }),
  traits: [
    {
      name: 'Stout Resilience',
      type: 'resistance',
      damageTypes: ['poison'],
      description: 'You have advantage on saving throws against poison, and you have resistance against poison damage.',
      advantageOn: ['saving throws against poison']
    }
  ]
};

export default HalflingStout;

