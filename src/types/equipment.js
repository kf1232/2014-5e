/**
 * @fileoverview JSDoc type definitions for D&D 5e equipment
 */

/**
 * @typedef {Object} Equipment
 * @property {string} name - Name of the equipment
 * @property {string} type - Type of equipment (weapon, armor, gear, tool)
 * @property {string} category - Category within the type
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the equipment
 * @property {string} rarity - Rarity of the item (common, uncommon, rare, etc.)
 * @property {boolean} requiresAttunement - Whether the item requires attunement
 */

/**
 * @typedef {Object} Weapon
 * @property {string} name - Name of the weapon
 * @property {string} type - Weapon type (simple, martial, etc.)
 * @property {string} category - Weapon category (melee, ranged, etc.)
 * @property {string} damage - Damage dice and type (e.g., "1d8 slashing")
 * @property {string} damageType - Type of damage (slashing, piercing, bludgeoning)
 * @property {string[]} properties - Weapon properties (finesse, two-handed, etc.)
 * @property {string} range - Range for ranged weapons
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the weapon
 */

/**
 * @typedef {Object} Armor
 * @property {string} name - Name of the armor
 * @property {string} type - Armor type (light, medium, heavy, shield)
 * @property {number} armorClass - Base armor class
 * @property {number} maxDexterityBonus - Maximum dexterity bonus (if applicable)
 * @property {boolean} stealthDisadvantage - Whether stealth checks have disadvantage
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the armor
 */

/**
 * @typedef {Object} AdventuringGear
 * @property {string} name - Name of the gear
 * @property {string} category - Category of gear
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the gear
 * @property {string[]} uses - Common uses for the gear
 */

/**
 * @typedef {Object} Tool
 * @property {string} name - Name of the tool
 * @property {string} category - Category of tool
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the tool
 * @property {string[]} uses - Common uses for the tool
 */
