/**
 * @fileoverview Tiefling race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../lib/utils/raceUtils.js';
import { createDarkvision, createResistance } from '../traits/index.js';

/**
 * Tiefling race
 * @type {Race}
 */
export const Tiefling = {
  id: 'tiefling',
  name: 'Tiefling',
  source: 'PHB',
  page: 42,
  description: 'To be greeted with stares and whispers, to suffer violence and insult on the street, to see mistrust and fear in every eye: this is the lot of the tiefling. And to twist the knife, tieflings know that this is because a pact struck generations ago infused the essence of Asmodeus—overlord of the Nine Hells—into their bloodline. Their appearance and their nature are not their fault but the result of an ancient sin, for which they and their children and their children\'s children will always be held accountable.',
  abilityScoreIncrease: abilityIncrease({
    intelligence: 1,
    charisma: 2
  }),
  size: 'Medium',
  sizeDescription: 'Tieflings are about the same size and build as humans. Your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Tieflings mature at the same rate as humans',
    max: 110
  },
  traits: [
    createDarkvision(60, 'your infernal heritage'),
    createResistance('fire', 'Hellish Resistance'),
    {
      name: 'Infernal Legacy',
      type: 'spellcasting',
      spellcastingAbility: 'charisma',
      description: 'You know the thaumaturgy cantrip. Once you reach 3rd level, you can cast the hellish rebuke spell as a 2nd-level spell with this trait; you regain the ability to cast it when you finish a long rest. Once you reach 5th level, you can also cast the darkness spell once per day with this trait; you regain the ability to cast it when you finish a long rest. Charisma is your spellcasting ability for these spells.',
      spells: ['thaumaturgy', 'hellish rebuke (3rd level)', 'darkness (5th level)']
    }
  ],
  languages: ['common', 'infernal']
};

export default Tiefling;

