/**
 * @fileoverview Race data validation utilities
 * Updated to support normalized race data structures
 */

import { languages } from '../../data/languages/index.js';
import { damageTypes } from '../../data/damageTypes/index.js';
import { createAbilityScores } from '../utils/raceUtils.js';

/**
 * Validate race data structure
 * @param {Object} race - Race data to validate
 * @returns {Object} Validation result with isValid and errors
 */
export function validateRace(race) {
  const errors = [];
  const warnings = [];

  // Check if race exists
  if (!race || typeof race !== 'object') {
    errors.push('Race data is required and must be an object');
    return { isValid: false, errors, warnings };
  }

  // Validate required fields
  const requiredFields = ['id', 'name', 'source', 'page'];
  for (const field of requiredFields) {
    if (!race[field]) {
      errors.push(`${field} is required`);
    }
  }

  // Validate source
  if (race.source && typeof race.source !== 'string') {
    errors.push('Source must be a string');
  }

  // Validate page
  if (race.page && typeof race.page !== 'number') {
    errors.push('Page must be a number');
  }

  // Validate ability score increases
  if (race.abilityScoreIncrease) {
    const asiValidation = validateAbilityScoreIncrease(race.abilityScoreIncrease);
    if (!asiValidation.isValid) {
      errors.push(...asiValidation.errors);
    }
  }

  // Validate size
  const validSizes = ['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'];
  if (race.size && !validSizes.includes(race.size)) {
    errors.push(`Size must be one of: ${validSizes.join(', ')}`);
  }

  // Validate speed
  if (race.speed && (typeof race.speed !== 'number' || race.speed <= 0)) {
    errors.push('Speed must be a positive number');
  }

  // Validate age
  if (race.age) {
    if (typeof race.age !== 'object') {
      errors.push('Age must be an object');
    } else {
      if (!race.age.maturity || typeof race.age.maturity !== 'string') {
        warnings.push('Age should have a maturity description');
      }
      if (typeof race.age.max !== 'number' || race.age.max <= 0) {
        warnings.push('Age should have a positive max value');
      }
    }
  }

  // Validate traits
  if (race.traits) {
    if (!Array.isArray(race.traits)) {
      errors.push('Traits must be an array');
    } else {
      race.traits.forEach((trait, index) => {
        const traitValidation = validateTrait(trait);
        if (!traitValidation.isValid) {
          errors.push(`Trait ${index}: ${traitValidation.errors.join(', ')}`);
        }
      });
    }
  }

  // Validate languages
  if (race.languages) {
    if (!Array.isArray(race.languages)) {
      errors.push('Languages must be an array');
    } else {
      race.languages.forEach(lang => {
        if (!languages[lang]) {
          warnings.push(`Unknown language: ${lang}`);
        }
      });
    }
  }

  // Validate subraces
  if (race.subraces && !Array.isArray(race.subraces)) {
    errors.push('Subraces must be an array');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate subrace data structure
 * @param {Object} subrace - Subrace data to validate
 * @returns {Object} Validation result
 */
export function validateSubrace(subrace) {
  const errors = [];
  const warnings = [];

  if (!subrace || typeof subrace !== 'object') {
    errors.push('Subrace data is required and must be an object');
    return { isValid: false, errors, warnings };
  }

  // Validate required fields
  const requiredFields = ['id', 'name', 'parentRace'];
  for (const field of requiredFields) {
    if (!subrace[field]) {
      errors.push(`${field} is required`);
    }
  }

  // Validate ability score increases
  if (subrace.abilityScoreIncrease) {
    const asiValidation = validateAbilityScoreIncrease(subrace.abilityScoreIncrease);
    if (!asiValidation.isValid) {
      errors.push(...asiValidation.errors);
    }
  }

  // Validate traits
  if (subrace.traits) {
    if (!Array.isArray(subrace.traits)) {
      errors.push('Traits must be an array');
    } else {
      subrace.traits.forEach((trait, index) => {
        const traitValidation = validateTrait(trait);
        if (!traitValidation.isValid) {
          errors.push(`Trait ${index}: ${traitValidation.errors.join(', ')}`);
        }
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate ability score increase
 * Now supports both full and simplified (normalized) formats
 * @param {Object} asi - Ability score increase object
 * @returns {Object} Validation result
 */
function validateAbilityScoreIncrease(asi) {
  const errors = [];

  if (!asi || typeof asi !== 'object') {
    errors.push('Ability score increase must be an object');
    return { isValid: false, errors };
  }

  const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
  
  // Accept both normalized (only non-zero) and full formats
  for (const ability of abilities) {
    if (ability in asi) {
      const value = asi[ability];
      if (typeof value !== 'number' || value < 0 || value > 2) {
        errors.push(`${ability} increase must be a number between 0 and 2`);
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate race trait
 * @param {Object} trait - Trait object to validate
 * @returns {Object} Validation result
 */
function validateTrait(trait) {
  const errors = [];

  if (!trait || typeof trait !== 'object') {
    errors.push('Trait must be an object');
    return { isValid: false, errors };
  }

  // Required fields
  if (!trait.name || typeof trait.name !== 'string') {
    errors.push('Trait must have a name');
  }

  if (!trait.description || typeof trait.description !== 'string') {
    errors.push('Trait must have a description');
  }

  if (!trait.type || typeof trait.type !== 'string') {
    errors.push('Trait must have a type');
  }

  // Validate damage types if present
  if (trait.damageTypes) {
    if (!Array.isArray(trait.damageTypes)) {
      errors.push('Damage types must be an array');
    } else {
      trait.damageTypes.forEach(dt => {
        if (!damageTypes[dt]) {
          errors.push(`Unknown damage type: ${dt}`);
        }
      });
    }
  }

  // Validate range if present
  if (trait.range && (typeof trait.range !== 'number' || trait.range <= 0)) {
    errors.push('Range must be a positive number');
  }

  // Validate limited use if present
  if (trait.limitedUse) {
    if (typeof trait.limitedUse !== 'object') {
      errors.push('Limited use must be an object');
    } else {
      if (!trait.limitedUse.type) {
        errors.push('Limited use must have a type');
      }
      if (typeof trait.limitedUse.uses !== 'number' || trait.limitedUse.uses <= 0) {
        errors.push('Limited use must have a positive number of uses');
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize race data by removing invalid fields
 * Normalizes ability scores to full format for use in character creation
 * @param {Object} race - Race data to sanitize
 * @returns {Object} Sanitized race data with full ability score object
 */
export function sanitizeRace(race) {
  if (!race || typeof race !== 'object') {
    return {};
  }

  const sanitized = { ...race };

  // Ensure required fields have defaults
  sanitized.id = sanitized.id || '';
  sanitized.name = sanitized.name || '';
  sanitized.source = sanitized.source || 'Unknown';
  sanitized.page = typeof sanitized.page === 'number' ? sanitized.page : 0;

  // Normalize ability score increase to full format
  // This ensures character builder always has all six abilities available
  if (sanitized.abilityScoreIncrease && typeof sanitized.abilityScoreIncrease === 'object') {
    sanitized.abilityScoreIncrease = createAbilityScores(sanitized.abilityScoreIncrease);
  } else {
    sanitized.abilityScoreIncrease = createAbilityScores({});
  }

  // Ensure arrays exist
  sanitized.traits = Array.isArray(sanitized.traits) ? sanitized.traits : [];
  sanitized.languages = Array.isArray(sanitized.languages) ? sanitized.languages : [];
  sanitized.subraces = Array.isArray(sanitized.subraces) ? sanitized.subraces : [];

  return sanitized;
}

/**
 * Get race data with all ability scores expanded (for character builder)
 * @param {Object} race - Race data (may have simplified ability scores)
 * @returns {Object} Race with full ability score object
 */
export function getRaceWithFullAbilities(race) {
  if (!race) return null;
  
  return {
    ...race,
    abilityScoreIncrease: createAbilityScores(race.abilityScoreIncrease || {})
  };
}
