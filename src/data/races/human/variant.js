/**
 * @fileoverview Human (Variant) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createAbilityChoice, createSkillChoice, createLanguageChoice } from '../../traits/index.js';

/**
 * Variant Human (alternative version, not a true subrace)
 * @type {Race}
 */
export const HumanVariant = {
  id: 'human-variant',
  name: 'Human (Variant)',
  source: 'PHB',
  page: 31,
  description: 'If your campaign uses the optional feat rules, your Dungeon Master might allow these variant traits, which replace the human\'s Ability Score Increase trait.',
  size: 'Medium',
  sizeDescription: 'Humans vary widely in height and build, from barely 5 feet to well over 6 feet tall. Regardless of your position in that range, your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Humans reach adulthood in their late teens',
    max: 100
  },
  abilityScoreIncrease: abilityIncrease({}),
  abilityScoreChoice: createAbilityChoice(2, 1, 'Choose any two unique abilities to increase by 1'),
  traits: [
    createSkillChoice(1, 'Skills', 'You gain proficiency in one skill of your choice.'),
    {
      name: 'Feat',
      type: 'feat',
      description: 'You gain one feat of your choice.',
      choices: {
        count: 1,
        type: 'feat'
      }
    }
  ],
  languages: ['common'],
  languageChoice: createLanguageChoice(1)
};

export default HumanVariant;

