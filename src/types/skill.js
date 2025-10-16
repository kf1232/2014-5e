/**
 * @fileoverview JSDoc type definitions for D&D 5e skills
 */

/**
 * @typedef {Object} Skill
 * @property {string} name - Name of the skill
 * @property {string} ability - Associated ability score (strength, dexterity, etc.)
 * @property {string} description - Description of the skill
 * @property {string[]} commonUses - Common uses for the skill
 * @property {boolean} isProficient - Whether the character is proficient in this skill
 * @property {number} modifier - Total skill modifier (ability + proficiency)
 */

/**
 * @typedef {Object} SkillCheck
 * @property {string} skill - Name of the skill being used
 * @property {number} abilityModifier - Modifier from the associated ability score
 * @property {number} proficiencyBonus - Proficiency bonus (if proficient)
 * @property {number} totalModifier - Total modifier for the skill check
 * @property {number} roll - Result of the d20 roll
 * @property {number} total - Total result of the skill check
 */
