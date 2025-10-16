/**
 * @fileoverview Halfling race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';

/**
 * Base Halfling race
 * @type {Race}
 */
export const Halfling = {
  id: 'halfling',
  name: 'Halfling',
  source: 'PHB',
  page: 26,
  description: 'The comforts of home are the goals of most halflings\' lives: a place to settle in peace and quiet, far from marauding monsters and clashing armies; a blazing fire and a generous meal; fine drink and fine conversation. Though some halflings live out their days in remote agricultural communities, others form nomadic bands that travel constantly, lured by the open road and the wide horizon to discover the wonders of new lands and peoples. But even these wanderers love peace, food, hearth, and home, though home might be a wagon jostling along a dirt road or a raft floating downriver.',
  abilityScoreIncrease: abilityIncrease({
    dexterity: 2
  }),
  size: 'Small',
  sizeDescription: 'Halflings average about 3 feet tall and weigh about 40 pounds. Your size is Small.',
  speed: 25,
  age: {
    maturity: 'A halfling reaches adulthood at the age of 20',
    max: 200
  },
  traits: [
    {
      name: 'Lucky',
      type: 'passive',
      description: 'When you roll a 1 on an attack roll, ability check, or saving throw, you can reroll the die and must use the new roll.'
    },
    {
      name: 'Brave',
      type: 'passive',
      description: 'You have advantage on saving throws against being frightened.'
    },
    {
      name: 'Halfling Nimbleness',
      type: 'passive',
      description: 'You can move through the space of any creature that is of a size larger than yours.'
    }
  ],
  languages: ['common', 'halfling'],
  subraces: ['halfling-lightfoot', 'halfling-stout']
};

export default Halfling;

