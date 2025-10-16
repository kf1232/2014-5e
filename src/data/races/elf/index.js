/**
 * @fileoverview Elf race data (D&D 5e 2014 - Player's Handbook)
 */

/**
 * Base Elf race
 * @type {Race}
 */
export const Elf = {
  id: 'elf',
  name: 'Elf',
  source: 'PHB',
  page: 21,
  description: 'Elves are a magical people of otherworldly grace, living in the world but not entirely part of it. They live in places of ethereal beauty, in the midst of ancient forests or in silvery spires glittering with faerie light, where soft music drifts through the air and gentle fragrances waft on the breeze. Elves love nature and magic, art and artistry, music and poetry, and the good things of the world.',
  abilityScoreIncrease: {
    strength: 0,
    dexterity: 2,
    constitution: 0,
    intelligence: 0,
    wisdom: 0,
    charisma: 0
  },
  size: 'Medium',
  sizeDescription: 'Elves range from under 5 to over 6 feet tall and have slender builds. Your size is Medium.',
  speed: 30,
  age: {
    maturity: 'Although elves reach physical maturity at about the same age as humans, the elven understanding of adulthood goes beyond physical growth to encompass worldly experience. An elf typically claims adulthood and an adult name around the age of 100',
    max: 750
  },
  traits: [
    {
      name: 'Darkvision',
      type: 'sense',
      range: 60,
      description: 'Accustomed to twilit forests and the night sky, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can\'t discern color in darkness, only shades of gray.'
    },
    {
      name: 'Keen Senses',
      type: 'proficiency',
      proficiencies: ['perception'],
      description: 'You have proficiency in the Perception skill.'
    },
    {
      name: 'Fey Ancestry',
      type: 'passive',
      description: 'You have advantage on saving throws against being charmed, and magic can\'t put you to sleep.'
    },
    {
      name: 'Trance',
      type: 'passive',
      description: 'Elves don\'t need to sleep. Instead, they meditate deeply, remaining semiconscious, for 4 hours a day. (The Common word for such meditation is "trance.") While meditating, you can dream after a fashion; such dreams are actually mental exercises that have become reflexive through years of practice. After resting in this way, you gain the same benefit that a human does from 8 hours of sleep. If you meditate during a long rest, you finish the rest after only 4 hours. You otherwise obey all the rules for a long rest; only the duration is changed.'
    }
  ],
  languages: ['common', 'elvish'],
  subraces: ['elf-drow', 'elf-high', 'elf-wood']
};

export default Elf;

