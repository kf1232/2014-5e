/**
 * @fileoverview Dwarf race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createDarkvision, createWeaponProficiency } from '../../traits/index.js';

/**
 * Base Dwarf race
 * @type {Race}
 */
export const Dwarf = {
  id: 'dwarf',
  name: 'Dwarf',
  source: 'PHB',
  page: 18,
  description: 'Bold and hardy, dwarves are known as skilled warriors, miners, and workers of stone and metal. Though they stand well under 5 feet tall, dwarves are so broad and compact that they can weigh as much as a human standing nearly two feet taller. Their courage and endurance are also easily a match for any of the larger folk.',
  abilityScoreIncrease: abilityIncrease({
    constitution: 2
  }),
  size: 'Medium',
  sizeDescription: 'Dwarves stand between 4 and 5 feet tall and average about 150 pounds. Your size is Medium.',
  speed: 25,
  age: {
    maturity: 'Dwarves mature at the same rate as humans, but they\'re considered young until they reach the age of 50',
    max: 350
  },
  traits: [
    {
      name: 'Speed',
      type: 'passive',
      description: 'Your speed is not reduced by wearing heavy armor.'
    },
    createDarkvision(60, 'life underground'),
    {
      name: 'Dwarven Resilience',
      type: 'resistance',
      damageTypes: ['poison'],
      description: 'You have advantage on saving throws against poison, and you have resistance against poison damage.',
      advantageOn: ['saving throws against poison']
    },
    createWeaponProficiency(
      ['battleaxe', 'handaxe', 'light hammer', 'warhammer'],
      'Dwarven Combat Training',
      'You have proficiency with the battleaxe, handaxe, light hammer, and warhammer.'
    ),
    {
      name: 'Tool Proficiency',
      type: 'proficiency',
      description: 'You gain proficiency with the artisan\'s tools of your choice: Smith\'s tools, brewer\'s supplies, or mason\'s tools.',
      choices: ['smith\'s tools', 'brewer\'s supplies', 'mason\'s tools']
    },
    {
      name: 'Stonecunning',
      type: 'passive',
      description: 'Whenever you make an Intelligence (History) check related to the origin of stonework, you are considered proficient in the History skill and add double your proficiency bonus to the check, instead of your normal proficiency bonus.'
    }
  ],
  languages: ['common', 'dwarvish'],
  subraces: ['dwarf-hill', 'dwarf-mountain']
};

export default Dwarf;

