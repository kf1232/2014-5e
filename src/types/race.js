/**
 * @fileoverview JSDoc type definitions for D&D 5e character races
 */

/**
 * @typedef {Object} Race
 * @property {string} id - Unique identifier for the race
 * @property {string} name - Name of the race
 * @property {string} source - Source book abbreviation (PHB, VGM, etc.)
 * @property {number} page - Page number in source book
 * @property {string} description - Description of the race
 * @property {AbilityScoreIncrease} abilityScoreIncrease - Ability score increases
 * @property {AgeInfo} age - Age information
 * @property {string} alignment - Typical alignment tendencies
 * @property {string} size - Creature size (Small, Medium, Large)
 * @property {number} speed - Base walking speed in feet
 * @property {RaceTrait[]} traits - Racial traits and features
 * @property {string[]} languages - Language IDs known
 * @property {string[]} subraces - Subrace IDs (if any)
 */

/**
 * @typedef {Object} AgeInfo
 * @property {string} maturity - Description of when the race reaches maturity
 * @property {number} max - Maximum typical lifespan in years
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
 * @property {string} type - Type of trait (sense, resistance, active, spellcasting, passive)
 * @property {number} [range] - Range in feet (for senses like darkvision)
 * @property {string[]} [damageTypes] - Damage type IDs (for resistances/immunities)
 * @property {string[]} [spells] - Spell IDs (for innate spellcasting)
 * @property {string} [spellcastingAbility] - Ability used for spellcasting
 * @property {LimitedUse} [limitedUse] - Usage limitations
 * @property {Object} [effects] - Additional mechanical effects
 */

/**
 * @typedef {Object} LimitedUse
 * @property {string} type - Type of rest required (longRest, shortRest, dawn, etc.)
 * @property {number} uses - Number of uses available
 * @property {string} [recharge] - Recharge condition (if applicable)
 */

/**
 * @typedef {Object} Subrace
 * @property {string} id - Unique identifier for the subrace
 * @property {string} name - Name of the subrace
 * @property {string} parentRace - ID of the parent race
 * @property {string} description - Description of the subrace
 * @property {AbilityScoreIncrease} abilityScoreIncrease - Additional ability score increases
 * @property {RaceTrait[]} traits - Additional racial traits
 * @property {string} [source] - Source book (if different from parent)
 * @property {number} [page] - Page number (if different from parent)
 */
