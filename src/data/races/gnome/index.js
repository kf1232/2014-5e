/**
 * @fileoverview Gnome race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createDarkvision } from '../../traits/index.js';

/**
 * Base Gnome race
 * @type {Race}
 */
export const Gnome = {
  id: 'gnome',
  name: 'Gnome',
  source: 'PHB',
  page: 35,
  description: 'A constant hum of busy activity pervades the warrens and neighborhoods where gnomes form their close-knit communities. Louder sounds punctuate the hum: a crunch of grinding gears here, a minor explosion there, a yelp of surprise or triumph, and especially bursts of laughter. Gnomes take delight in life, enjoying every moment of invention, exploration, investigation, creation, and play.',
  abilityScoreIncrease: abilityIncrease({
    intelligence: 2
  }),
  size: 'Small',
  sizeDescription: 'Gnomes are between 3 and 4 feet tall and average about 40 pounds. Your size is Small.',
  speed: 25,
  age: {
    maturity: 'Gnomes mature at the same rate humans do, and most are expected to settle down into an adult life by around age 40',
    max: 500
  },
  traits: [
    createDarkvision(60, 'life underground'),
    {
      name: 'Gnome Cunning',
      type: 'passive',
      description: 'You have advantage on all Intelligence, Wisdom, and Charisma saving throws against magic.',
      advantageOn: ['Intelligence saving throws against magic', 'Wisdom saving throws against magic', 'Charisma saving throws against magic']
    }
  ],
  languages: ['common', 'gnomish'],
  subraces: ['gnome-forest', 'gnome-rock']
};

export default Gnome;

