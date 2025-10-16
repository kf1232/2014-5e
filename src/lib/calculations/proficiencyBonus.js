/**
 * @fileoverview D&D 5e proficiency bonus calculations
 */

/**
 * Calculate proficiency bonus based on character level
 * Formula: 2 + ((level - 1) / 4), rounded up
 * @param {number} level - Character level (1-20)
 * @returns {number} Proficiency bonus
 */
export function calculateProficiencyBonus(level) {
  if (typeof level !== 'number' || level < 1 || level > 20) {
    throw new Error('Character level must be a number between 1 and 20');
  }
  return Math.ceil(level / 4) + 1;
}

/**
 * Get proficiency bonus for a specific level range
 * @param {number} level - Character level
 * @returns {Object} Proficiency bonus information
 */
export function getProficiencyBonusInfo(level) {
  const bonus = calculateProficiencyBonus(level);
  
  let tier = '';
  if (level >= 17) tier = 'Tier 4 (17-20)';
  else if (level >= 11) tier = 'Tier 3 (11-16)';
  else if (level >= 5) tier = 'Tier 2 (5-10)';
  else tier = 'Tier 1 (1-4)';

  return {
    bonus,
    tier,
    level,
  };
}

/**
 * Calculate saving throw bonus
 * @param {number} abilityModifier - Ability modifier
 * @param {boolean} proficient - Whether proficient in the saving throw
 * @param {number} proficiencyBonus - Proficiency bonus
 * @returns {number} Total saving throw bonus
 */
export function calculateSavingThrowBonus(abilityModifier, proficient, proficiencyBonus) {
  if (typeof abilityModifier !== 'number') {
    throw new Error('Ability modifier must be a number');
  }
  if (typeof proficient !== 'boolean') {
    throw new Error('Proficient must be a boolean');
  }
  if (typeof proficiencyBonus !== 'number') {
    throw new Error('Proficiency bonus must be a number');
  }

  return abilityModifier + (proficient ? proficiencyBonus : 0);
}

/**
 * Calculate attack bonus
 * @param {number} abilityModifier - Ability modifier (usually STR for melee, DEX for ranged)
 * @param {boolean} proficient - Whether proficient with the weapon
 * @param {number} proficiencyBonus - Proficiency bonus
 * @param {number} magicBonus - Magic weapon bonus (optional)
 * @returns {number} Total attack bonus
 */
export function calculateAttackBonus(abilityModifier, proficient, proficiencyBonus, magicBonus = 0) {
  if (typeof abilityModifier !== 'number') {
    throw new Error('Ability modifier must be a number');
  }
  if (typeof proficient !== 'boolean') {
    throw new Error('Proficient must be a boolean');
  }
  if (typeof proficiencyBonus !== 'number') {
    throw new Error('Proficiency bonus must be a number');
  }
  if (typeof magicBonus !== 'number') {
    throw new Error('Magic bonus must be a number');
  }

  return abilityModifier + (proficient ? proficiencyBonus : 0) + magicBonus;
}

/**
 * Calculate spell save DC
 * @param {number} abilityModifier - Spellcasting ability modifier
 * @param {number} proficiencyBonus - Proficiency bonus
 * @param {number} magicBonus - Magic item bonus (optional)
 * @returns {number} Spell save DC
 */
export function calculateSpellSaveDC(abilityModifier, proficiencyBonus, magicBonus = 0) {
  if (typeof abilityModifier !== 'number') {
    throw new Error('Ability modifier must be a number');
  }
  if (typeof proficiencyBonus !== 'number') {
    throw new Error('Proficiency bonus must be a number');
  }
  if (typeof magicBonus !== 'number') {
    throw new Error('Magic bonus must be a number');
  }

  return 8 + abilityModifier + proficiencyBonus + magicBonus;
}

/**
 * Calculate spell attack bonus
 * @param {number} abilityModifier - Spellcasting ability modifier
 * @param {number} proficiencyBonus - Proficiency bonus
 * @param {number} magicBonus - Magic item bonus (optional)
 * @returns {number} Spell attack bonus
 */
export function calculateSpellAttackBonus(abilityModifier, proficiencyBonus, magicBonus = 0) {
  if (typeof abilityModifier !== 'number') {
    throw new Error('Ability modifier must be a number');
  }
  if (typeof proficiencyBonus !== 'number') {
    throw new Error('Proficiency bonus must be a number');
  }
  if (typeof magicBonus !== 'number') {
    throw new Error('Magic bonus must be a number');
  }

  return abilityModifier + proficiencyBonus + magicBonus;
}
