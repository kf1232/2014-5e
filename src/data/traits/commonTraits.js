/**
 * @fileoverview Common reusable racial traits for D&D 5e
 * These traits can be imported and used across multiple races
 */

/**
 * Creates a Darkvision trait with customizable range and flavor text
 * @param {number} range - Range in feet (default 60)
 * @param {string} reason - Flavor text explaining the source (e.g., "your infernal heritage", "your elf blood")
 * @returns {Object} Darkvision trait object
 */
export const createDarkvision = (range = 60, reason = 'superior vision in dark and dim conditions') => ({
  name: 'Darkvision',
  type: 'sense',
  range,
  description: `Thanks to ${reason}, you have superior vision in dark and dim conditions. You can see in dim light within ${range} feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray.`
});

/**
 * Standard Fey Ancestry trait (Elves, Half-Elves)
 */
export const FeyAncestry = {
  name: 'Fey Ancestry',
  type: 'passive',
  description: 'You have advantage on saving throws against being charmed, and magic can\'t put you to sleep.'
};

/**
 * Creates a damage resistance trait
 * @param {string|string[]} damageTypes - Single damage type or array of damage types
 * @param {string} name - Name of the trait (optional, defaults to "Damage Resistance")
 * @param {string} description - Custom description (optional)
 * @returns {Object} Resistance trait object
 */
export const createResistance = (damageTypes, name = 'Damage Resistance', description = null) => {
  const types = Array.isArray(damageTypes) ? damageTypes : [damageTypes];
  const typeList = types.join(', ');
  
  return {
    name,
    type: 'resistance',
    damageTypes: types,
    description: description || `You have resistance to ${typeList} damage.`
  };
};

/**
 * Creates a skill proficiency trait
 * @param {string|string[]} skills - Single skill or array of skills
 * @param {string} name - Name of the trait
 * @param {string} description - Description of the trait
 * @returns {Object} Skill proficiency trait object
 */
export const createSkillProficiency = (skills, name, description) => ({
  name,
  type: 'proficiency',
  proficiencies: Array.isArray(skills) ? skills : [skills],
  description
});

/**
 * Creates a weapon proficiency trait
 * @param {string[]} weapons - Array of weapon names
 * @param {string} name - Name of the trait
 * @param {string} description - Description of the trait
 * @returns {Object} Weapon proficiency trait object
 */
export const createWeaponProficiency = (weapons, name, description) => ({
  name,
  type: 'proficiency',
  proficiencies: weapons,
  description
});

/**
 * Creates a skill choice trait (choose X skills from a list or any skill)
 * @param {number} count - Number of skills to choose
 * @param {string} name - Name of the trait
 * @param {string} description - Description of the trait
 * @param {string[]} choices - Optional array of specific skills to choose from
 * @returns {Object} Skill choice trait object
 */
export const createSkillChoice = (count, name, description, choices = null) => ({
  name,
  type: 'proficiency',
  description,
  choices: {
    count,
    type: 'skill',
    ...(choices && { options: choices })
  }
});

/**
 * Creates a limited use ability (short rest, long rest, etc.)
 * @param {string} restType - Type of rest required ('shortRest', 'longRest', 'dawn')
 * @param {number} uses - Number of uses between rests
 * @returns {Object} Limited use object
 */
export const createLimitedUse = (restType, uses = 1) => ({
  type: restType,
  uses
});

/**
 * Creates a language choice object
 * @param {number} count - Number of languages to choose
 * @param {string} description - Description text
 * @returns {Object} Language choice object
 */
export const createLanguageChoice = (count = 1, description = null) => ({
  count,
  description: description || `${count === 1 ? 'One' : count} extra language${count > 1 ? 's' : ''} of your choice`
});

/**
 * Creates an ability score choice object (like Half-Elf or Variant Human)
 * @param {number} count - Number of abilities to increase
 * @param {number} amount - Amount to increase each ability by
 * @param {string} description - Description text
 * @param {string[]} exclude - Optional array of abilities to exclude from choice
 * @returns {Object} Ability score choice object
 */
export const createAbilityChoice = (count, amount = 1, description = null, exclude = null) => ({
  count,
  amount,
  description: description || `Choose any ${count === 1 ? '' : `${count} `}${count === 1 ? 'other ' : ''}unique abilit${count === 1 ? 'y' : 'ies'} to increase by ${amount}`,
  ...(exclude && { exclude })
});

/**
 * Standard Trance trait (Elves)
 */
export const Trance = {
  name: 'Trance',
  type: 'passive',
  description: 'Elves don\'t need to sleep. Instead, they meditate deeply, remaining semiconscious, for 4 hours a day. (The Common word for such meditation is "trance.") While meditating, you can dream after a fashion; such dreams are actually mental exercises that have become reflexive through years of practice. After resting in this way, you gain the same benefit that a human does from 8 hours of sleep. If you meditate during a long rest, you finish the rest after only 4 hours. You otherwise obey all the rules for a long rest; only the duration is changed.'
};


