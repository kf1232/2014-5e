/**
 * @fileoverview Dwarf (Hill) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Hill Dwarf subrace
 * @type {Subrace}
 */
export const DwarfHill = {
  id: 'dwarf-hill',
  name: 'Dwarf (Hill)',
  parentRace: 'dwarf',
  source: 'PHB',
  page: 20,
  description: 'As a hill dwarf, you have keen senses, deep intuition, and remarkable resilience. The gold dwarves of Faerûn in their mighty southern kingdom are hill dwarves, as are the exiled Neidar and the debased Klar of Krynn in the Dragonlance setting.',
  abilityScoreIncrease: abilityIncrease({
    wisdom: 1
  }),
  traits: [
    {
      name: 'Dwarven Toughness',
      type: 'passive',
      description: 'Your hit point maximum increases by 1, and it increases by 1 every time you gain a level.'
    }
  ]
};

export default DwarfHill;

