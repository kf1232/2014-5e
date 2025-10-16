/**
 * @fileoverview Import/Export utilities for character data
 */

/**
 * Export character to JSON file
 * @param {Character} character - Character to export
 * @param {string} filename - Optional filename (defaults to character name)
 * @returns {boolean} True if successful, false otherwise
 */
export function exportCharacterToFile(character, filename = null) {
  try {
    // Create a clean export object without internal IDs if needed
    const exportData = {
      ...character,
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
      source: 'D&D 5e Character Builder',
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    
    // Create download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Use provided filename or generate one from character name
    const exportFilename = filename || 
      `${character.name || 'character'}-level-${character.level || 1}.json`;
    
    link.download = exportFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the URL object
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Failed to export character:', error);
    return false;
  }
}

/**
 * Import character from JSON file
 * @param {File} file - JSON file to import
 * @returns {Promise<Character|null>} Character data or null if failed
 */
export function importCharacterFromFile(file) {
  return new Promise((resolve) => {
    try {
      if (!file || file.type !== 'application/json') {
        throw new Error('Invalid file type. Please select a JSON file.');
      }

      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const jsonString = event.target.result;
          const importedData = JSON.parse(jsonString);
          
          // Validate imported data structure
          if (!isValidCharacterData(importedData)) {
            throw new Error('Invalid character data format.');
          }

          // Clean and normalize the imported data
          const character = normalizeImportedCharacter(importedData);
          resolve(character);
        } catch (error) {
          console.error('Failed to parse imported character:', error);
          resolve(null);
        }
      };

      reader.onerror = () => {
        console.error('Failed to read file');
        resolve(null);
      };

      reader.readAsText(file);
    } catch (error) {
      console.error('Failed to import character:', error);
      resolve(null);
    }
  });
}

/**
 * Validate imported character data structure
 * @param {Object} data - Data to validate
 * @returns {boolean} True if valid, false otherwise
 */
function isValidCharacterData(data) {
  if (!data || typeof data !== 'object') {
    return false;
  }

  // Check for required fields
  const requiredFields = ['name', 'level', 'abilityScores'];
  for (const field of requiredFields) {
    if (!(field in data)) {
      return false;
    }
  }

  // Validate ability scores
  if (!data.abilityScores || typeof data.abilityScores !== 'object') {
    return false;
  }

  const abilityScores = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
  for (const ability of abilityScores) {
    if (typeof data.abilityScores[ability] !== 'number' || 
        data.abilityScores[ability] < 1 || 
        data.abilityScores[ability] > 30) {
      return false;
    }
  }

  return true;
}

/**
 * Normalize imported character data
 * @param {Object} importedData - Raw imported data
 * @returns {Character} Normalized character data
 */
function normalizeImportedCharacter(importedData) {
  const character = {
    ...importedData,
    id: importedData.id || crypto.randomUUID(),
    createdAt: importedData.createdAt ? new Date(importedData.createdAt) : new Date(),
    updatedAt: new Date(),
  };

  // Ensure arrays exist
  if (!Array.isArray(character.equipment)) {
    character.equipment = [];
  }
  if (!Array.isArray(character.spells)) {
    character.spells = [];
  }

  // Ensure skill proficiencies object exists
  if (!character.skillProficiencies || typeof character.skillProficiencies !== 'object') {
    character.skillProficiencies = {
      athletics: false,
      acrobatics: false,
      sleightOfHand: false,
      stealth: false,
      arcana: false,
      history: false,
      investigation: false,
      nature: false,
      religion: false,
      animalHandling: false,
      insight: false,
      medicine: false,
      perception: false,
      survival: false,
      deception: false,
      intimidation: false,
      performance: false,
      persuasion: false,
    };
  }

  // Ensure spell slots object exists
  if (!character.spellSlots || typeof character.spellSlots !== 'object') {
    character.spellSlots = {
      0: 0, // Cantrips known
      1: 0, 2: 0, 3: 0, 4: 0, 5: 0,
      6: 0, 7: 0, 8: 0, 9: 0,
    };
  }

  // Ensure ability modifiers are calculated
  if (!character.abilityModifiers || typeof character.abilityModifiers !== 'object') {
    character.abilityModifiers = calculateAbilityModifiers(character.abilityScores);
  }

  // Ensure proficiency bonus is calculated
  if (typeof character.proficiencyBonus !== 'number') {
    character.proficiencyBonus = calculateProficiencyBonus(character.level || 1);
  }

  return character;
}

/**
 * Calculate ability modifiers from ability scores
 * @param {AbilityScores} abilityScores - Ability scores
 * @returns {AbilityScores} Ability modifiers
 */
function calculateAbilityModifiers(abilityScores) {
  const modifiers = {};
  for (const [ability, score] of Object.entries(abilityScores)) {
    modifiers[ability] = Math.floor((score - 10) / 2);
  }
  return modifiers;
}

/**
 * Calculate proficiency bonus based on level
 * @param {number} level - Character level
 * @returns {number} Proficiency bonus
 */
function calculateProficiencyBonus(level) {
  return Math.ceil(level / 4) + 1;
}

/**
 * Get character data as JSON string
 * @param {Character} character - Character to convert
 * @returns {string} JSON string representation
 */
export function characterToJSON(character) {
  try {
    return JSON.stringify(character, null, 2);
  } catch (error) {
    console.error('Failed to convert character to JSON:', error);
    return null;
  }
}

/**
 * Parse character from JSON string
 * @param {string} jsonString - JSON string to parse
 * @returns {Character|null} Character data or null if failed
 */
export function characterFromJSON(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    if (isValidCharacterData(data)) {
      return normalizeImportedCharacter(data);
    }
    return null;
  } catch (error) {
    console.error('Failed to parse character from JSON:', error);
    return null;
  }
}
