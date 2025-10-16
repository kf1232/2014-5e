/**
 * @fileoverview Utility functions for race data structures
 */

/**
 * Creates an ability score increase object
 * Only includes non-zero values for readability
 * 
 * @param {Object} scores - Object with ability scores (only specify non-zero values)
 * @returns {Object} Complete ability score object with all six abilities
 * 
 * @example
 * createAbilityScores({ constitution: 2 })
 * // Returns: { strength: 0, dexterity: 0, constitution: 2, intelligence: 0, wisdom: 0, charisma: 0 }
 */
export const createAbilityScores = (scores = {}) => ({
  strength: scores.strength || 0,
  dexterity: scores.dexterity || 0,
  constitution: scores.constitution || 0,
  intelligence: scores.intelligence || 0,
  wisdom: scores.wisdom || 0,
  charisma: scores.charisma || 0
});

/**
 * Simplified ability score input - only specify what increases
 * This is a more readable alternative for defining races
 * 
 * @param {Object} scores - Object with only the non-zero ability scores
 * @returns {Object} The same object (for direct use in race definitions)
 * 
 * @example
 * abilityIncrease({ constitution: 2, wisdom: 1 })
 */
export const abilityIncrease = (scores) => scores;

/**
 * Creates an age object
 * @param {string} maturity - Description of maturity
 * @param {number} max - Maximum lifespan
 * @returns {Object} Age object
 */
export const createAge = (maturity, max) => ({
  maturity,
  max
});

/**
 * Combines ability score increases from race and subrace
 * @param {Object} raceScores - Race ability score increases
 * @param {Object} subraceScores - Subrace ability score increases
 * @returns {Object} Combined ability scores
 */
export const combineAbilityScores = (raceScores, subraceScores) => {
  const combined = { ...createAbilityScores(raceScores) };
  
  if (subraceScores) {
    Object.keys(subraceScores).forEach(ability => {
      if (subraceScores[ability]) {
        combined[ability] += subraceScores[ability];
      }
    });
  }
  
  return combined;
};

/**
 * Gets all traits from a race and optional subrace combined
 * @param {Object} race - Race object
 * @param {Object} subrace - Optional subrace object
 * @returns {Array} Combined array of traits
 */
export const getAllTraits = (race, subrace = null) => {
  const traits = [...(race.traits || [])];
  
  if (subrace && subrace.traits) {
    traits.push(...subrace.traits);
  }
  
  return traits;
};

/**
 * Gets all languages from a race and optional subrace
 * @param {Object} race - Race object
 * @param {Object} subrace - Optional subrace object
 * @returns {Array} Array of language names
 */
export const getAllLanguages = (race, subrace = null) => {
  const languages = [...(race.languages || [])];
  
  if (subrace && subrace.languages) {
    languages.push(...subrace.languages);
  }
  
  return [...new Set(languages)]; // Remove duplicates
};

/**
 * Calculates total language choices available
 * @param {Object} race - Race object
 * @param {Object} subrace - Optional subrace object
 * @returns {number} Total number of language choices
 */
export const getLanguageChoiceCount = (race, subrace = null) => {
  let count = 0;
  
  if (race.languageChoice) {
    count += race.languageChoice.count;
  }
  
  if (subrace && subrace.languageChoice) {
    count += subrace.languageChoice.count;
  }
  
  return count;
};


