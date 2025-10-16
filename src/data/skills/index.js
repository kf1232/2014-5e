/**
 * @fileoverview D&D 5e skills data
 * Contains all skills with their associated ability scores
 */

/**
 * All D&D 5e skills with their associated ability scores
 * @type {Object.<string, Skill>}
 */
export const skills = {
  athletics: {
    name: 'Athletics',
    ability: 'strength',
    description: 'Your Strength (Athletics) check covers difficult situations you encounter while climbing, jumping, or swimming.',
    commonUses: ['Climbing', 'Jumping', 'Swimming', 'Grappling']
  },
  acrobatics: {
    name: 'Acrobatics',
    ability: 'dexterity',
    description: 'Your Dexterity (Acrobatics) check covers your attempt to stay on your feet in a tricky situation.',
    commonUses: ['Balancing', 'Tumbling', 'Escaping grapples', 'Landing safely']
  },
  sleightOfHand: {
    name: 'Sleight of Hand',
    ability: 'dexterity',
    description: 'Whenever you attempt an act of legerdemain or manual trickery, make a Dexterity (Sleight of Hand) check.',
    commonUses: ['Pickpocketing', 'Concealing objects', 'Sleight of hand tricks', 'Planting evidence']
  },
  stealth: {
    name: 'Stealth',
    ability: 'dexterity',
    description: 'Make a Dexterity (Stealth) check when you attempt to conceal yourself from enemies, slink past guards, slip away without being noticed, or sneak up on someone without being seen or heard.',
    commonUses: ['Hiding', 'Sneaking', 'Moving silently', 'Avoiding detection']
  },
  arcana: {
    name: 'Arcana',
    ability: 'intelligence',
    description: 'Your Intelligence (Arcana) check measures your ability to recall lore about spells, magic items, eldritch symbols, magical traditions, the planes of existence, and the inhabitants of those planes.',
    commonUses: ['Identifying magic items', 'Understanding spells', 'Recognizing magical effects', 'Knowledge of planes']
  },
  history: {
    name: 'History',
    ability: 'intelligence',
    description: 'Your Intelligence (History) check measures your ability to recall lore about historical events, legendary people, ancient kingdoms, past disputes, recent wars, and lost civilizations.',
    commonUses: ['Historical knowledge', 'Ancient civilizations', 'Legendary figures', 'Past events']
  },
  investigation: {
    name: 'Investigation',
    ability: 'intelligence',
    description: 'When you look around for clues and make deductions based on those clues, you make an Intelligence (Investigation) check.',
    commonUses: ['Finding clues', 'Analyzing evidence', 'Searching for hidden objects', 'Solving puzzles']
  },
  nature: {
    name: 'Nature',
    ability: 'intelligence',
    description: 'Your Intelligence (Nature) check measures your ability to recall lore about terrain, plants and animals, the weather, and natural cycles.',
    commonUses: ['Plant and animal knowledge', 'Weather patterns', 'Natural terrain', 'Survival in wilderness']
  },
  religion: {
    name: 'Religion',
    ability: 'intelligence',
    description: 'Your Intelligence (Religion) check measures your ability to recall lore about deities, rites and prayers, religious hierarchies, holy symbols, and the practices of secret cults.',
    commonUses: ['Religious knowledge', 'Deity lore', 'Holy symbols', 'Religious practices']
  },
  animalHandling: {
    name: 'Animal Handling',
    ability: 'wisdom',
    description: 'When there is any question whether you can calm down a domesticated animal, keep a mount from getting spooked, or intuit an animal\'s intentions, the DM might call for a Wisdom (Animal Handling) check.',
    commonUses: ['Calming animals', 'Training animals', 'Riding mounts', 'Understanding animal behavior']
  },
  insight: {
    name: 'Insight',
    ability: 'wisdom',
    description: 'Your Wisdom (Insight) check decides whether you can determine the true intentions of a creature, such as when searching out a lie or predicting someone\'s next move.',
    commonUses: ['Detecting lies', 'Reading emotions', 'Understanding motives', 'Predicting behavior']
  },
  medicine: {
    name: 'Medicine',
    ability: 'wisdom',
    description: 'A Wisdom (Medicine) check lets you try to stabilize a dying companion or diagnose an illness.',
    commonUses: ['Stabilizing dying creatures', 'Diagnosing diseases', 'Treating wounds', 'Medical knowledge']
  },
  perception: {
    name: 'Perception',
    ability: 'wisdom',
    description: 'Your Wisdom (Perception) check lets you spot, hear, or otherwise detect the presence of something. It measures your general awareness of your surroundings and the keenness of your senses.',
    commonUses: ['Spotting hidden creatures', 'Hearing sounds', 'Noticing details', 'Detecting ambushes']
  },
  survival: {
    name: 'Survival',
    ability: 'wisdom',
    description: 'The DM might ask you to make a Wisdom (Survival) check to follow tracks, hunt wild game, guide your group through frozen wastelands, identify signs that owlbears live nearby, predict the weather, or avoid quicksand and other natural hazards.',
    commonUses: ['Tracking', 'Hunting', 'Navigation', 'Weather prediction', 'Finding food and water']
  },
  deception: {
    name: 'Deception',
    ability: 'charisma',
    description: 'Your Charisma (Deception) check determines whether you can convincingly hide the truth, either verbally or through your actions.',
    commonUses: ['Lying', 'Bluffing', 'Disguising intentions', 'Creating false identities']
  },
  intimidation: {
    name: 'Intimidation',
    ability: 'charisma',
    description: 'When you attempt to influence someone through overt threats, hostile actions, and physical violence, the DM might ask you to make a Charisma (Intimidation) check.',
    commonUses: ['Threatening', 'Coercing', 'Inspiring fear', 'Interrogating']
  },
  performance: {
    name: 'Performance',
    ability: 'charisma',
    description: 'Your Charisma (Performance) check determines how well you can delight an audience with music, dance, acting, storytelling, or some other form of entertainment.',
    commonUses: ['Acting', 'Dancing', 'Playing music', 'Storytelling', 'Entertaining']
  },
  persuasion: {
    name: 'Persuasion',
    ability: 'charisma',
    description: 'When you attempt to influence someone or a group of people with tact, social graces, or good nature, the DM might ask you to make a Charisma (Persuasion) check.',
    commonUses: ['Negotiating', 'Convincing others', 'Diplomacy', 'Inspiring loyalty']
  }
};

/**
 * Get all available skill names
 * @returns {string[]} Array of skill names
 */
export const getSkillNames = () => Object.keys(skills);

/**
 * Get a specific skill by name
 * @param {string} skillName - The name of the skill
 * @returns {Skill|undefined} The skill object or undefined if not found
 */
export const getSkill = (skillName) => skills[skillName];

/**
 * Get skills by ability score
 * @param {string} ability - The ability score name
 * @returns {Skill[]} Array of skills for the given ability
 */
export const getSkillsByAbility = (ability) => {
  return Object.values(skills).filter(skill => skill.ability === ability);
};
