/**
 * @fileoverview D&D 5e ability modifier calculations
 */

/**
 * Calculate ability modifier from ability score
 * Formula: (score - 10) / 2, rounded down
 * @param {number} score - Ability score (1-30)
 * @returns {number} Ability modifier
 */
export function calculateAbilityModifier(score) {
  if (typeof score !== 'number' || score < 1 || score > 30) {
    throw new Error('Ability score must be a number between 1 and 30');
  }
  return Math.floor((score - 10) / 2);
}

/**
 * Calculate all ability modifiers from ability scores
 * @param {AbilityScores} abilityScores - Object containing all ability scores
 * @returns {AbilityScores} Object containing all ability modifiers
 */
export function calculateAllAbilityModifiers(abilityScores) {
  const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
  const modifiers = {};

  for (const ability of abilities) {
    if (abilityScores[ability] !== undefined) {
      modifiers[ability] = calculateAbilityModifier(abilityScores[ability]);
    }
  }

  return modifiers;
}

/**
 * Get ability modifier for a specific ability
 * @param {AbilityScores} abilityScores - Object containing all ability scores
 * @param {string} ability - Ability name
 * @returns {number} Ability modifier
 */
export function getAbilityModifier(abilityScores, ability) {
  if (!abilityScores || typeof abilityScores !== 'object') {
    throw new Error('Ability scores must be an object');
  }
  
  if (!abilityScores[ability]) {
    throw new Error(`Ability score for ${ability} not found`);
  }

  return calculateAbilityModifier(abilityScores[ability]);
}

/**
 * Get ability score name from modifier value
 * @param {number} modifier - Ability modifier
 * @returns {string} Ability score name (e.g., "Average", "Good", etc.)
 */
export function getAbilityScoreName(modifier) {
  if (modifier >= 4) return 'Legendary';
  if (modifier >= 3) return 'Epic';
  if (modifier >= 2) return 'Excellent';
  if (modifier >= 1) return 'Good';
  if (modifier >= 0) return 'Average';
  if (modifier >= -1) return 'Below Average';
  if (modifier >= -2) return 'Poor';
  if (modifier >= -3) return 'Very Poor';
  if (modifier >= -4) return 'Terrible';
  return 'Abysmal';
}

/**
 * Get ability score description
 * @param {number} score - Ability score
 * @returns {string} Description of the ability score
 */
export function getAbilityScoreDescription(score) {
  const modifier = calculateAbilityModifier(score);
  const name = getAbilityScoreName(modifier);
  
  return `${score} (${modifier >= 0 ? '+' : ''}${modifier}) - ${name}`;
}

/**
 * Calculate carrying capacity based on strength
 * @param {number} strength - Strength score
 * @returns {Object} Carrying capacity information
 */
export function calculateCarryingCapacity(strength) {
  const modifier = calculateAbilityModifier(strength);
  const carryingCapacity = strength * 15; // 15 lbs per point of strength
  const pushDragLift = strength * 30; // 30 lbs per point of strength
  
  return {
    carryingCapacity,
    pushDragLift,
    modifier,
  };
}

/**
 * Calculate jump distances based on strength
 * @param {number} strength - Strength score
 * @param {number} speed - Movement speed in feet
 * @returns {Object} Jump distance information
 */
export function calculateJumpDistances(strength, speed = 30) {
  const modifier = calculateAbilityModifier(strength);
  
  return {
    longJump: strength, // feet with 10 feet running start
    longJumpNoRun: Math.floor(strength / 2), // feet without running start
    highJump: 3 + modifier, // feet with 10 feet running start
    highJumpNoRun: Math.floor((3 + modifier) / 2), // feet without running start
  };
}
