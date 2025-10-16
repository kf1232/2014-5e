/**
 * @fileoverview Half-Orc race data (D&D 5e 2014 - Player's Handbook)
 */

import { abilityIncrease } from '../../lib/utils/raceUtils.js';
import { createDarkvision, createSkillProficiency, createLimitedUse } from '../traits/index.js';

/**
 * Half-Orc race
 * @type {Race}
 */
export const HalfOrc = {
  id: 'half-orc',
  name: 'Half-Orc',
  source: 'PHB',
  page: 40,
  description: 'Whether united under the leadership of a mighty warlock or having fought to a standstill after years of conflict, orc and human tribes sometimes form alliances, joining forces into a larger horde to the terror of civilized lands nearby. When these alliances are sealed by marriages, half-orcs are born. Some half-orcs rise to become proud chiefs of orc tribes, their human blood giving them an edge over their full-blooded orc rivals. Some venture into the world to prove their worth among humans and other more civilized races. Many of these become adventurers, achieving greatness for their mighty deeds and notoriety for their barbaric customs and savage fury.',
  abilityScoreIncrease: abilityIncrease({
    strength: 2,
    constitution: 1
  }),
  size: 'Medium',
  sizeDescription: 'Half-orcs are somewhat larger and bulkier than humans, and they range from 5 to well over 6 feet tall. Your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Half-orcs mature a little faster than humans, reaching adulthood around age 14',
    max: 75
  },
  traits: [
    createDarkvision(60, 'your orc blood'),
    createSkillProficiency('intimidation', 'Menacing', 'You gain proficiency in the Intimidation skill.'),
    {
      name: 'Relentless Endurance',
      type: 'active',
      limitedUse: createLimitedUse('longRest', 1),
      description: 'When you are reduced to 0 hit points but not killed outright, you can drop to 1 hit point instead. You can\'t use this feature again until you finish a long rest.'
    },
    {
      name: 'Savage Attacks',
      type: 'passive',
      description: 'When you score a critical hit with a melee weapon attack, you can roll one of the weapon\'s damage dice one additional time and add it to the extra damage of the critical hit.'
    }
  ],
  languages: ['common', 'orc']
};

export default HalfOrc;

