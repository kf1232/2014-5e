/**
 * @fileoverview Gnome (Rock) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Rock Gnome subrace
 * @type {Subrace}
 */
export const GnomeRock = {
  id: 'gnome-rock',
  name: 'Gnome (Rock)',
  parentRace: 'gnome',
  source: 'PHB',
  page: 37,
  description: 'As a rock gnome, you have a natural inventiveness and hardiness beyond that of other gnomes. Most gnomes in the worlds of D&D are rock gnomes, including the tinker gnomes of the Dragonlance setting.',
  abilityScoreIncrease: abilityIncrease({
    constitution: 1
  }),
  traits: [
    {
      name: 'Artificer\'s Lore',
      type: 'passive',
      description: 'Whenever you make an Intelligence (History) check related to magic items, alchemical objects, or technological devices, you can add twice your proficiency bonus, instead of any proficiency bonus you normally apply.'
    },
    {
      name: 'Tinker',
      type: 'proficiency',
      proficiencies: ['tinker\'s tools'],
      description: 'You have proficiency with artisan\'s tools (tinker\'s tools). Using those tools, you can spend 1 hour and 10 gp worth of materials to construct a Tiny clockwork device (AC 5, 1 hp). The device ceases to function after 24 hours (unless you spend 1 hour repairing it to keep the device functioning), or when you use your action to dismantle it; at that time, you can reclaim the materials used to create it. You can have up to three such devices active at a time. When you create a device, choose one of the following options: Clockwork Toy (a toy animal, monster, or person that moves about when placed on the ground), Fire Starter (produces a miniature flame for lighting candles or torches), or Music Box (plays a single song at a moderate volume when opened).'
    }
  ]
};

export default GnomeRock;

