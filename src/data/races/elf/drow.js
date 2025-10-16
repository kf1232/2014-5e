/**
 * @fileoverview Elf (Drow) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createWeaponProficiency } from '../../traits/index.js';

/**
 * Drow (Dark Elf) subrace
 * @type {Subrace}
 */
export const ElfDrow = {
  id: 'elf-drow',
  name: 'Elf (Drow)',
  parentRace: 'elf',
  source: 'PHB',
  page: 24,
  description: 'Descended from an earlier subrace of dark-skinned elves, the drow were banished from the surface world for following the goddess Lolth down the path to evil and corruption. Now they have built their own civilization in the depths of the Underdark, patterned after the Way of Lolth. Also called dark elves, the drow have black skin that resembles polished obsidian and stark white or pale yellow hair. They commonly have very pale eyes (so pale as to be mistaken for white) in shades of lilac, silver, pink, red, and blue. They tend to be smaller and thinner than most elves.',
  abilityScoreIncrease: abilityIncrease({
    charisma: 1
  }),
  traits: [
    {
      name: 'Superior Darkvision',
      type: 'sense',
      range: 120,
      description: 'Your darkvision has a radius of 120 feet.'
    },
    {
      name: 'Sunlight Sensitivity',
      type: 'passive',
      description: 'You have disadvantage on attack rolls and on Wisdom (Perception) checks that rely on sight when you, the target of your attack, or whatever you are trying to perceive is in direct sunlight.'
    },
    {
      name: 'Drow Magic',
      type: 'spellcasting',
      spellcastingAbility: 'charisma',
      description: 'You know the dancing lights cantrip. When you reach 3rd level, you can cast the faerie fire spell once with this trait and regain the ability to do so when you finish a long rest. When you reach 5th level, you can cast the darkness spell once with this trait and regain the ability to do so when you finish a long rest. Charisma is your spellcasting ability for these spells.',
      spells: ['dancing lights', 'faerie fire (3rd level)', 'darkness (5th level)']
    },
    createWeaponProficiency(
      ['rapier', 'shortsword', 'hand crossbow'],
      'Drow Weapon Training',
      'You have proficiency with rapiers, shortswords, and hand crossbows.'
    )
  ]
};

export default ElfDrow;

