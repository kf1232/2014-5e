/**
 * @fileoverview JSDoc type definitions for D&D 5e character classes
 */

/**
 * @typedef {Object} Class
 * @property {string} name - Name of the class
 * @property {string} description - Description of the class
 * @property {number} hitDie - Hit die type (e.g., 8 for d8)
 * @property {AbilityScores} primaryAbility - Primary ability scores for the class
 * @property {AbilityScores} savingThrowProficiencies - Saving throw proficiencies
 * @property {string[]} skillProficiencies - Available skill proficiencies
 * @property {number} skillProficiencyCount - Number of skills to choose
 * @property {Equipment[]} startingEquipment - Starting equipment options
 * @property {number} startingGold - Starting gold amount
 * @property {ClassFeature[]} features - Class features by level
 * @property {Spellcasting} spellcasting - Spellcasting information (if applicable)
 */

/**
 * @typedef {Object} ClassFeature
 * @property {number} level - Level at which the feature is gained
 * @property {string} name - Name of the feature
 * @property {string} description - Description of the feature
 * @property {string} type - Type of feature (class, subclass, etc.)
 * @property {Object} options - Optional choices for the feature
 */

/**
 * @typedef {Object} Spellcasting
 * @property {string} ability - Ability score used for spellcasting
 * @property {number} spellSaveDC - Base spell save DC
 * @property {number} spellAttackBonus - Base spell attack bonus
 * @property {SpellSlotsByLevel} spellSlots - Spell slots by level
 * @property {string[]} cantripsKnown - Cantrips known by level
 * @property {string[]} spellsKnown - Spells known by level
 */

/**
 * @typedef {Object} SpellSlotsByLevel
 * @property {Object} 1 - Spell slots for 1st level spells by character level
 * @property {Object} 2 - Spell slots for 2nd level spells by character level
 * @property {Object} 3 - Spell slots for 3rd level spells by character level
 * @property {Object} 4 - Spell slots for 4th level spells by character level
 * @property {Object} 5 - Spell slots for 5th level spells by character level
 * @property {Object} 6 - Spell slots for 6th level spells by character level
 * @property {Object} 7 - Spell slots for 7th level spells by character level
 * @property {Object} 8 - Spell slots for 8th level spells by character level
 * @property {Object} 9 - Spell slots for 9th level spells by character level
 */
