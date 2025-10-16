/**
 * @fileoverview JSDoc type definitions for D&D 5e character races
 */

/**
 * @typedef {Object} Race
 * @property {string} name - Name of the race
 * @property {string} description - Description of the race
 * @property {AbilityScoreIncrease} abilityScoreIncrease - Ability score increases
 * @property {number} age - Typical age range
 * @property {string} alignment - Typical alignment tendencies
 * @property {string} size - Creature size (Small, Medium, Large)
 * @property {number} speed - Base walking speed in feet
 * @property {RaceTrait[]} traits - Racial traits and features
 * @property {string[]} languages - Languages known
 * @property {Subrace[]} subraces - Available subraces (if any)
 */

/**
 * @typedef {Object} AbilityScoreIncrease
 * @property {number} strength - Strength increase
 * @property {number} dexterity - Dexterity increase
 * @property {number} constitution - Constitution increase
 * @property {number} intelligence - Intelligence increase
 * @property {number} wisdom - Wisdom increase
 * @property {number} charisma - Charisma increase
 */

/**
 * @typedef {Object} RaceTrait
 * @property {string} name - Name of the trait
 * @property {string} description - Description of the trait
 * @property {string} type - Type of trait (passive, active, etc.)
 * @property {Object} effects - Mechanical effects of the trait
 */

/**
 * @typedef {Object} Subrace
 * @property {string} name - Name of the subrace
 * @property {string} description - Description of the subrace
 * @property {AbilityScoreIncrease} abilityScoreIncrease - Additional ability score increases
 * @property {RaceTrait[]} traits - Additional racial traits
 */
