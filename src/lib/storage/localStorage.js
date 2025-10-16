/**
 * @fileoverview localStorage wrapper utilities for character data
 */

const CHARACTER_STORAGE_KEY = 'dnd-character-builder-character';

/**
 * Save character to localStorage
 * @param {Character} character - Character to save
 * @returns {boolean} True if successful, false otherwise
 */
export function saveCharacter(character) {
  try {
    const characterData = JSON.stringify(character);
    localStorage.setItem(CHARACTER_STORAGE_KEY, characterData);
    return true;
  } catch (error) {
    console.error('Failed to save character to localStorage:', error);
    return false;
  }
}

/**
 * Load character from localStorage
 * @returns {Character|null} Character data or null if not found/invalid
 */
export function loadCharacter() {
  try {
    const characterData = localStorage.getItem(CHARACTER_STORAGE_KEY);
    if (!characterData) {
      return null;
    }

    const character = JSON.parse(characterData);
    
    // Validate that the loaded data has required fields
    if (!character || typeof character !== 'object') {
      return null;
    }

    // Ensure dates are properly parsed
    if (character.createdAt) {
      character.createdAt = new Date(character.createdAt);
    }
    if (character.updatedAt) {
      character.updatedAt = new Date(character.updatedAt);
    }

    return character;
  } catch (error) {
    console.error('Failed to load character from localStorage:', error);
    return null;
  }
}

/**
 * Clear character from localStorage
 * @returns {boolean} True if successful, false otherwise
 */
export function clearCharacter() {
  try {
    localStorage.removeItem(CHARACTER_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear character from localStorage:', error);
    return false;
  }
}

/**
 * Check if character exists in localStorage
 * @returns {boolean} True if character exists, false otherwise
 */
export function hasCharacter() {
  try {
    return localStorage.getItem(CHARACTER_STORAGE_KEY) !== null;
  } catch (error) {
    console.error('Failed to check character existence in localStorage:', error);
    return false;
  }
}

/**
 * Get character storage info
 * @returns {Object} Storage information
 */
export function getCharacterStorageInfo() {
  try {
    const characterData = localStorage.getItem(CHARACTER_STORAGE_KEY);
    if (!characterData) {
      return {
        exists: false,
        size: 0,
        lastModified: null,
      };
    }

    const character = JSON.parse(characterData);
    return {
      exists: true,
      size: characterData.length,
      lastModified: character.updatedAt ? new Date(character.updatedAt) : null,
      characterName: character.name || 'Unnamed Character',
    };
  } catch (error) {
    console.error('Failed to get character storage info:', error);
    return {
      exists: false,
      size: 0,
      lastModified: null,
    };
  }
}
