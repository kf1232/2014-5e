/**
 * @fileoverview D&D 5e 2014 damage types system
 * All damage types from the Player's Handbook
 */

/**
 * @typedef {Object} DamageType
 * @property {string} id - Unique identifier for the damage type
 * @property {string} name - Display name of the damage type
 * @property {string} description - Brief description of the damage type
 * @property {string[]} commonSources - Common sources of this damage type
 */

/**
 * Physical damage types
 * @type {Object.<string, DamageType>}
 */
export const physicalDamageTypes = {
  bludgeoning: {
    id: 'bludgeoning',
    name: 'Bludgeoning',
    description: 'Blunt force attacks from hammers, falling, constriction, and the like.',
    commonSources: ['Clubs', 'Hammers', 'Falling']
  },
  piercing: {
    id: 'piercing',
    name: 'Piercing',
    description: 'Puncturing and impaling attacks from spears, arrows, and monsters bites.',
    commonSources: ['Arrows', 'Spears', 'Fangs']
  },
  slashing: {
    id: 'slashing',
    name: 'Slashing',
    description: 'Cuts, lacerations, and slashes from swords, axes, and monster claws.',
    commonSources: ['Swords', 'Axes', 'Claws']
  }
};

/**
 * Elemental damage types
 * @type {Object.<string, DamageType>}
 */
export const elementalDamageTypes = {
  acid: {
    id: 'acid',
    name: 'Acid',
    description: 'Corrosive liquids and digestive enzymes.',
    commonSources: ['Black dragon breath', 'Acid splash spell']
  },
  cold: {
    id: 'cold',
    name: 'Cold',
    description: 'Freezing temperatures and magical cold.',
    commonSources: ['White dragon breath', 'Cone of cold spell']
  },
  fire: {
    id: 'fire',
    name: 'Fire',
    description: 'Burning flames and intense heat.',
    commonSources: ['Red dragon breath', 'Fireball spell']
  },
  lightning: {
    id: 'lightning',
    name: 'Lightning',
    description: 'Electrical discharges and thunderbolts.',
    commonSources: ['Blue dragon breath', 'Lightning bolt spell']
  },
  thunder: {
    id: 'thunder',
    name: 'Thunder',
    description: 'Concussive force and sonic booms.',
    commonSources: ['Thunderwave spell', 'Shatter spell']
  }
};

/**
 * Magical damage types
 * @type {Object.<string, DamageType>}
 */
export const magicalDamageTypes = {
  force: {
    id: 'force',
    name: 'Force',
    description: 'Pure magical energy focused into a damaging form.',
    commonSources: ['Magic missile spell', 'Eldritch blast']
  },
  necrotic: {
    id: 'necrotic',
    name: 'Necrotic',
    description: 'Energy that withers matter and the soul.',
    commonSources: ['Undead attacks', 'Chill touch spell']
  },
  poison: {
    id: 'poison',
    name: 'Poison',
    description: 'Toxic substances and venoms.',
    commonSources: ['Snake venom', 'Poison spray spell']
  },
  psychic: {
    id: 'psychic',
    name: 'Psychic',
    description: 'Mental attacks that assault the mind.',
    commonSources: ['Mind flayer attacks', 'Vicious mockery spell']
  },
  radiant: {
    id: 'radiant',
    name: 'Radiant',
    description: 'Searing light and divine energy.',
    commonSources: ['Sacred flame spell', 'Celestial attacks']
  }
};

/**
 * All damage types combined
 * @type {Object.<string, DamageType>}
 */
export const damageTypes = {
  ...physicalDamageTypes,
  ...elementalDamageTypes,
  ...magicalDamageTypes
};

/**
 * Array of all damage type IDs
 * @type {string[]}
 */
export const DAMAGE_TYPE_IDS = Object.keys(damageTypes);

/**
 * Array of physical damage type IDs
 * @type {string[]}
 */
export const PHYSICAL_DAMAGE_IDS = Object.keys(physicalDamageTypes);

/**
 * Array of elemental damage type IDs
 * @type {string[]}
 */
export const ELEMENTAL_DAMAGE_IDS = Object.keys(elementalDamageTypes);

/**
 * Array of magical damage type IDs
 * @type {string[]}
 */
export const MAGICAL_DAMAGE_IDS = Object.keys(magicalDamageTypes);

/**
 * Get all damage type IDs
 * @returns {string[]} Array of damage type IDs
 */
export const getDamageTypeIds = () => DAMAGE_TYPE_IDS;

/**
 * Get a specific damage type by ID
 * @param {string} damageTypeId - The damage type ID
 * @returns {DamageType|undefined} The damage type object or undefined if not found
 */
export const getDamageType = (damageTypeId) => damageTypes[damageTypeId];

/**
 * Get multiple damage types by IDs
 * @param {string[]} damageTypeIds - Array of damage type IDs
 * @returns {DamageType[]} Array of damage type objects
 */
export const getDamageTypes = (damageTypeIds) => {
  return damageTypeIds
    .map(id => damageTypes[id])
    .filter(Boolean);
};

/**
 * Check if a damage type exists
 * @param {string} damageTypeId - The damage type ID to check
 * @returns {boolean} True if the damage type exists
 */
export const hasDamageType = (damageTypeId) => damageTypeId in damageTypes;

/**
 * Check if a damage type is physical
 * @param {string} damageTypeId - The damage type ID
 * @returns {boolean} True if the damage type is physical
 */
export const isPhysicalDamage = (damageTypeId) => damageTypeId in physicalDamageTypes;

/**
 * Check if a damage type is elemental
 * @param {string} damageTypeId - The damage type ID
 * @returns {boolean} True if the damage type is elemental
 */
export const isElementalDamage = (damageTypeId) => damageTypeId in elementalDamageTypes;

/**
 * Check if a damage type is magical
 * @param {string} damageTypeId - The damage type ID
 * @returns {boolean} True if the damage type is magical
 */
export const isMagicalDamage = (damageTypeId) => damageTypeId in magicalDamageTypes;
