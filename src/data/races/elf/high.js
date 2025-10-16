/**
 * @fileoverview Elf (High) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createWeaponProficiency } from '../../traits/index.js';

/**
 * High Elf subrace
 * @type {Subrace}
 */
export const ElfHigh = {
  id: 'elf-high',
  name: 'Elf (High)',
  parentRace: 'elf',
  source: 'PHB',
  page: 23,
  description: 'As a high elf, you have a keen mind and a mastery of at least the basics of magic. In many of the worlds of D&D, there are two kinds of high elves. One type (which includes the gray elves and valley elves of Greyhawk, the Silvanesti of Dragonlance, and the sun elves of the Forgotten Realms) is haughty and reclusive, believing themselves to be superior to non-elves and even other elves. The other type (including the high elves of Greyhawk, the Qualinesti of Dragonlance, and the moon elves of the Forgotten Realms) are more common and more friendly, and often encountered among humans and other races.',
  abilityScoreIncrease: abilityIncrease({
    intelligence: 1
  }),
  traits: [
    createWeaponProficiency(
      ['longsword', 'shortsword', 'shortbow', 'longbow'],
      'Elf Weapon Training',
      'You have proficiency with the longsword, shortsword, shortbow, and longbow.'
    ),
    {
      name: 'Cantrip',
      type: 'spellcasting',
      spellcastingAbility: 'intelligence',
      description: 'You know one cantrip of your choice from the wizard spell list. Intelligence is your spellcasting ability for it.'
    },
    {
      name: 'Extra Language',
      type: 'language',
      description: 'You can speak, read, and write one extra language of your choice.'
    }
  ]
};

export default ElfHigh;

