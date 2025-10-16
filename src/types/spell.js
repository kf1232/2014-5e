/**
 * @fileoverview JSDoc type definitions for D&D 5e spells
 */

/**
 * @typedef {Object} Spell
 * @property {string} name - Name of the spell
 * @property {number} level - Spell level (0 for cantrips)
 * @property {string} school - School of magic
 * @property {string} castingTime - Casting time
 * @property {string} range - Spell range
 * @property {string} components - Spell components (V, S, M)
 * @property {string} materialComponent - Material component description (if any)
 * @property {string} duration - Spell duration
 * @property {string} description - Spell description
 * @property {string} higherLevels - Description of effects at higher levels
 * @property {string[]} classes - Classes that can cast this spell
 * @property {boolean} ritual - Whether the spell can be cast as a ritual
 * @property {boolean} concentration - Whether the spell requires concentration
 * @property {string} damageType - Type of damage dealt (if applicable)
 * @property {string} saveType - Type of saving throw required (if applicable)
 * @property {string} attackType - Type of attack roll required (if applicable)
 */

/**
 * @typedef {Object} SpellSlot
 * @property {number} level - Level of the spell slot
 * @property {number} total - Total number of slots of this level
 * @property {number} used - Number of slots used
 * @property {number} remaining - Number of slots remaining
 */

/**
 * @typedef {Object} PreparedSpell
 * @property {string} spellId - ID of the spell
 * @property {string} name - Name of the spell
 * @property {number} level - Level of the spell
 * @property {boolean} prepared - Whether the spell is prepared
 * @property {boolean} ritual - Whether the spell can be cast as a ritual
 */

/**
 * @typedef {Object} Spellcasting
 * @property {string} ability - Ability score used for spellcasting
 * @property {number} spellSaveDC - Spell save DC
 * @property {number} spellAttackBonus - Spell attack bonus
 * @property {SpellSlot[]} spellSlots - Available spell slots
 * @property {PreparedSpell[]} preparedSpells - Prepared spells
 * @property {string[]} knownSpells - Known spells (for spontaneous casters)
 * @property {string[]} cantrips - Known cantrips
 */
