/**
 * @fileoverview Half-Elf race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../lib/utils/raceUtils.js';
import { createDarkvision, createAbilityChoice, createSkillChoice, createLanguageChoice, FeyAncestry } from '../traits/index.js';

/**
 * Half-Elf race
 * @type {Race}
 */
export const HalfElf = {
  id: 'half-elf',
  name: 'Half-Elf',
  source: 'PHB',
  page: 38,
  description: 'Walking in two worlds but truly belonging to neither, half-elves combine what some say are the best qualities of their elf and human parents: human curiosity, inventiveness, and ambition tempered by the refined senses, love of nature, and artistic tastes of the elves. Some half-elves live among humans, set apart by their emotional and physical differences, watching friends and loved ones age while time barely touches them. Others live with the elves, growing restless as they reach adulthood in the timeless elven realms, while their peers continue to live as children. Many half-elves, unable to fit into either society, choose lives of solitary wandering or join with other misfits and outcasts in the adventuring life.',
  abilityScoreIncrease: abilityIncrease({
    charisma: 2
  }),
  abilityScoreChoice: createAbilityChoice(2, 1, 'Choose any other two unique abilities to increase by 1'),
  size: 'Medium',
  sizeDescription: 'Half-elves are about the same size as humans, ranging from 5 to 6 feet tall. Your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Half-elves mature at the same rate humans do and reach adulthood around the age of 20',
    max: 180
  },
  traits: [
    createDarkvision(60, 'your elf blood'),
    FeyAncestry,
    createSkillChoice(2, 'Skill Versatility', 'You gain proficiency in two skills of your choice.')
  ],
  languages: ['common', 'elvish'],
  languageChoice: createLanguageChoice(1)
};

export default HalfElf;

