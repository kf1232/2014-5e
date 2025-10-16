/**
 * @fileoverview Elf (Wood) subrace data
 */

import { abilityIncrease } from '../../../lib/utils/raceUtils.js';
import { createWeaponProficiency } from '../../traits/index.js';

/**
 * Wood Elf subrace
 * @type {Subrace}
 */
export const ElfWood = {
  id: 'elf-wood',
  name: 'Elf (Wood)',
  parentRace: 'elf',
  source: 'PHB',
  page: 24,
  description: 'As a wood elf, you have keen senses and deep intuition, and your fleet feet carry you quickly and stealthily through your native forests. This category includes the wild elves (grugach) of Greyhawk and the Kagonesti of Dragonlance, as well as the races called wood elves in Greyhawk and the Forgotten Realms. In Faerûn, wood elves (also called wild elves, green elves, or forest elves) are reclusive and distrusting of non-elves.',
  abilityScoreIncrease: abilityIncrease({
    wisdom: 1
  }),
  traits: [
    createWeaponProficiency(
      ['longsword', 'shortsword', 'shortbow', 'longbow'],
      'Elf Weapon Training',
      'You have proficiency with the longsword, shortsword, shortbow, and longbow.'
    ),
    {
      name: 'Fleet of Foot',
      type: 'passive',
      description: 'Your base walking speed increases to 35 feet.'
    },
    {
      name: 'Mask of the Wild',
      type: 'passive',
      description: 'You can attempt to hide even when you are only lightly obscured by foliage, heavy rain, falling snow, mist, and other natural phenomena.'
    }
  ]
};

export default ElfWood;

