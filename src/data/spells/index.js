/**
 * @fileoverview D&D 5e spells data
 * Contains all spells organized by level and class
 */

/**
 * All available spells organized by level
 * @type {Object.<number, Object.<string, Spell>>}
 */
export const spells = {
  // Spells will be organized by level
  // Example structure:
  // 0: { // Cantrips
  //   firebolt: { name: 'Fire Bolt', level: 0, ... },
  // },
  // 1: { // 1st level spells
  //   magicMissile: { name: 'Magic Missile', level: 1, ... },
  // },
};

/**
 * Get all available spell levels
 * @returns {number[]} Array of spell levels
 */
export const getSpellLevels = () => Object.keys(spells).map(Number).sort((a, b) => a - b);

/**
 * Get spells by level
 * @param {number} level - The spell level
 * @returns {Object.<string, Spell>|undefined} Spells of the given level or undefined
 */
export const getSpellsByLevel = (level) => spells[level];

/**
 * Get a specific spell
 * @param {number} level - The spell level
 * @param {string} spellName - The name of the spell
 * @returns {Spell|undefined} The spell or undefined if not found
 */
export const getSpell = (level, spellName) => {
  const levelSpells = spells[level];
  return levelSpells ? levelSpells[spellName] : undefined;
};

/**
 * Get all spells for a specific class
 * @param {string} className - The class name
 * @returns {Spell[]} Array of spells available to the class
 */
export const getSpellsByClass = (className) => {
  const allSpells = [];
  Object.values(spells).forEach(levelSpells => {
    Object.values(levelSpells).forEach(spell => {
      if (spell.classes && spell.classes.includes(className)) {
        allSpells.push(spell);
      }
    });
  });
  return allSpells;
};
