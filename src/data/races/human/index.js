/**
 * @fileoverview Human race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createLanguageChoice } from '../../traits/index.js';

/**
 * Base Human race
 * @type {Race}
 */
export const Human = {
  id: 'human',
  name: 'Human (Standard)',
  source: 'PHB',
  page: 29,
  description: 'In the reckonings of most worlds, humans are the youngest of the common races, late to arrive on the world scene and short-lived in comparison to dwarves, elves, and dragons. Perhaps it is because of their shorter lives that they strive to achieve as much as they can in the years they are given. Or maybe they feel they have something to prove to the elder races, and that\'s why they build their mighty empires on the foundation of conquest and trade. Whatever drives them, humans are the innovators, the achievers, and the pioneers of the worlds.',
  abilityScoreIncrease: abilityIncrease({
    strength: 1,
    dexterity: 1,
    constitution: 1,
    intelligence: 1,
    wisdom: 1,
    charisma: 1
  }),
  size: 'Medium',
  sizeDescription: 'Humans vary widely in height and build, from barely 5 feet to well over 6 feet tall. Regardless of your position in that range, your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Humans reach adulthood in their late teens',
    max: 100
  },
  traits: [],
  languages: ['common'],
  languageChoice: createLanguageChoice(1)
};

export default Human;

