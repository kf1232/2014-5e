/**
 * @fileoverview Character data validation utilities
 */

/**
 * Validate character data structure
 * @param {Object} character - Character data to validate
 * @returns {Object} Validation result with isValid and errors
 */
export function validateCharacter(character) {
  const errors = [];
  const warnings = [];

  // Check if character exists
  if (!character || typeof character !== 'object') {
    errors.push('Character data is required and must be an object');
    return { isValid: false, errors, warnings };
  }

  // Validate required string fields
  const requiredStringFields = ['name', 'race', 'class'];
  for (const field of requiredStringFields) {
    if (!character[field] || typeof character[field] !== 'string' || character[field].trim() === '') {
      errors.push(`${field} is required and must be a non-empty string`);
    }
  }

  // Validate level
  if (typeof character.level !== 'number' || character.level < 1 || character.level > 20) {
    errors.push('Level must be a number between 1 and 20');
  }

  // Validate ability scores
  const abilityScoreValidation = validateAbilityScores(character.abilityScores);
  if (!abilityScoreValidation.isValid) {
    errors.push(...abilityScoreValidation.errors);
  }

  // Validate ability modifiers
  if (character.abilityModifiers) {
    const abilityModifierValidation = validateAbilityModifiers(character.abilityModifiers);
    if (!abilityModifierValidation.isValid) {
      errors.push(...abilityModifierValidation.errors);
    }
  }

  // Validate skill proficiencies
  if (character.skillProficiencies) {
    const skillValidation = validateSkillProficiencies(character.skillProficiencies);
    if (!skillValidation.isValid) {
      errors.push(...skillValidation.errors);
    }
  }

  // Validate equipment
  if (character.equipment) {
    const equipmentValidation = validateEquipment(character.equipment);
    if (!equipmentValidation.isValid) {
      errors.push(...equipmentValidation.errors);
    }
  }

  // Validate spells
  if (character.spells) {
    const spellValidation = validateSpells(character.spells);
    if (!spellValidation.isValid) {
      errors.push(...spellValidation.errors);
    }
  }

  // Validate spell slots
  if (character.spellSlots) {
    const spellSlotValidation = validateSpellSlots(character.spellSlots);
    if (!spellSlotValidation.isValid) {
      errors.push(...spellSlotValidation.errors);
    }
  }

  // Validate hit points
  if (typeof character.hitPoints !== 'number' || character.hitPoints < 0) {
    warnings.push('Hit points should be a non-negative number');
  }

  if (typeof character.maxHitPoints !== 'number' || character.maxHitPoints < 1) {
    warnings.push('Maximum hit points should be a positive number');
  }

  // Validate armor class
  if (typeof character.armorClass !== 'number' || character.armorClass < 0) {
    warnings.push('Armor class should be a non-negative number');
  }

  // Validate speed
  if (typeof character.speed !== 'number' || character.speed < 0) {
    warnings.push('Speed should be a non-negative number');
  }

  // Validate proficiency bonus
  if (typeof character.proficiencyBonus !== 'number' || character.proficiencyBonus < 2 || character.proficiencyBonus > 6) {
    warnings.push('Proficiency bonus should be between 2 and 6');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate ability scores
 * @param {Object} abilityScores - Ability scores to validate
 * @returns {Object} Validation result
 */
export function validateAbilityScores(abilityScores) {
  const errors = [];

  if (!abilityScores || typeof abilityScores !== 'object') {
    errors.push('Ability scores must be an object');
    return { isValid: false, errors };
  }

  const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
  
  for (const ability of abilities) {
    const score = abilityScores[ability];
    if (typeof score !== 'number' || score < 1 || score > 30) {
      errors.push(`${ability} score must be a number between 1 and 30`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate ability modifiers
 * @param {Object} abilityModifiers - Ability modifiers to validate
 * @returns {Object} Validation result
 */
export function validateAbilityModifiers(abilityModifiers) {
  const errors = [];

  if (!abilityModifiers || typeof abilityModifiers !== 'object') {
    errors.push('Ability modifiers must be an object');
    return { isValid: false, errors };
  }

  const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
  
  for (const ability of abilities) {
    const modifier = abilityModifiers[ability];
    if (typeof modifier !== 'number' || modifier < -10 || modifier > 10) {
      errors.push(`${ability} modifier must be a number between -10 and 10`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate skill proficiencies
 * @param {Object} skillProficiencies - Skill proficiencies to validate
 * @returns {Object} Validation result
 */
export function validateSkillProficiencies(skillProficiencies) {
  const errors = [];

  if (!skillProficiencies || typeof skillProficiencies !== 'object') {
    errors.push('Skill proficiencies must be an object');
    return { isValid: false, errors };
  }

  const skills = [
    'athletics', 'acrobatics', 'sleightOfHand', 'stealth',
    'arcana', 'history', 'investigation', 'nature', 'religion',
    'animalHandling', 'insight', 'medicine', 'perception', 'survival',
    'deception', 'intimidation', 'performance', 'persuasion'
  ];

  for (const skill of skills) {
    const proficient = skillProficiencies[skill];
    if (typeof proficient !== 'boolean') {
      errors.push(`${skill} proficiency must be a boolean value`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate equipment array
 * @param {Array} equipment - Equipment array to validate
 * @returns {Object} Validation result
 */
export function validateEquipment(equipment) {
  const errors = [];

  if (!Array.isArray(equipment)) {
    errors.push('Equipment must be an array');
    return { isValid: false, errors };
  }

  for (let i = 0; i < equipment.length; i++) {
    const item = equipment[i];
    
    if (!item || typeof item !== 'object') {
      errors.push(`Equipment item ${i} must be an object`);
      continue;
    }

    if (!item.name || typeof item.name !== 'string') {
      errors.push(`Equipment item ${i} must have a name`);
    }

    if (typeof item.quantity !== 'number' || item.quantity < 1) {
      errors.push(`Equipment item ${i} must have a positive quantity`);
    }

    if (typeof item.weight !== 'number' || item.weight < 0) {
      errors.push(`Equipment item ${i} must have a non-negative weight`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate spells array
 * @param {Array} spells - Spells array to validate
 * @returns {Object} Validation result
 */
export function validateSpells(spells) {
  const errors = [];

  if (!Array.isArray(spells)) {
    errors.push('Spells must be an array');
    return { isValid: false, errors };
  }

  for (let i = 0; i < spells.length; i++) {
    const spell = spells[i];
    
    if (!spell || typeof spell !== 'object') {
      errors.push(`Spell ${i} must be an object`);
      continue;
    }

    if (!spell.name || typeof spell.name !== 'string') {
      errors.push(`Spell ${i} must have a name`);
    }

    if (typeof spell.level !== 'number' || spell.level < 0 || spell.level > 9) {
      errors.push(`Spell ${i} must have a level between 0 and 9`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate spell slots object
 * @param {Object} spellSlots - Spell slots to validate
 * @returns {Object} Validation result
 */
export function validateSpellSlots(spellSlots) {
  const errors = [];

  if (!spellSlots || typeof spellSlots !== 'object') {
    errors.push('Spell slots must be an object');
    return { isValid: false, errors };
  }

  for (let level = 0; level <= 9; level++) {
    const slots = spellSlots[level];
    if (typeof slots !== 'number' || slots < 0) {
      const levelName = level === 0 ? 'cantrips' : `level ${level}`;
      errors.push(`Spell slots for ${levelName} must be a non-negative number`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize character data by removing invalid fields
 * @param {Object} character - Character data to sanitize
 * @returns {Object} Sanitized character data
 */
export function sanitizeCharacter(character) {
  if (!character || typeof character !== 'object') {
    return {};
  }

  const sanitized = { ...character };

  // Ensure required fields have default values
  sanitized.name = sanitized.name || '';
  sanitized.race = sanitized.race || '';
  sanitized.class = sanitized.class || '';
  sanitized.level = typeof sanitized.level === 'number' ? Math.max(1, Math.min(20, sanitized.level)) : 1;

  // Sanitize ability scores
  if (sanitized.abilityScores && typeof sanitized.abilityScores === 'object') {
    const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
    for (const ability of abilities) {
      if (typeof sanitized.abilityScores[ability] !== 'number') {
        sanitized.abilityScores[ability] = 10;
      } else {
        sanitized.abilityScores[ability] = Math.max(1, Math.min(30, sanitized.abilityScores[ability]));
      }
    }
  }

  // Ensure arrays exist
  sanitized.equipment = Array.isArray(sanitized.equipment) ? sanitized.equipment : [];
  sanitized.spells = Array.isArray(sanitized.spells) ? sanitized.spells : [];

  // Ensure objects exist
  sanitized.skillProficiencies = sanitized.skillProficiencies || {};
  sanitized.spellSlots = sanitized.spellSlots || {
    0: 0, // Cantrips known
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0,
    6: 0, 7: 0, 8: 0, 9: 0,
  };

  return sanitized;
}
