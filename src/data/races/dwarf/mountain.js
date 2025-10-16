/**
 * @fileoverview Dwarf (Mountain) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Mountain Dwarf subrace
 * @type {Subrace}
 */
export const DwarfMountain = {
  id: 'dwarf-mountain',
  name: 'Dwarf (Mountain)',
  parentRace: 'dwarf',
  source: 'PHB',
  page: 20,
  description: 'As a mountain dwarf, you\'re strong and hardy, accustomed to a difficult life in rugged terrain. You\'re probably on the tall side (for a dwarf), and tend toward lighter coloration. The shield dwarves of northern Faerûn, as well as the ruling Hylar clan and the noble Daewar clan of Dragonlance, are mountain dwarves.',
  abilityScoreIncrease: abilityIncrease({
    strength: 2
  }),
  traits: [
    {
      name: 'Dwarven Armor Training',
      type: 'proficiency',
      proficiencies: ['light armor', 'medium armor'],
      description: 'You have proficiency with light and medium armor.'
    }
  ]
};

export default DwarfMountain;

