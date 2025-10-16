/**
 * @fileoverview Exports all D&D 5e character races
 * Races are added as individual files and exported here
 */

// Import races as they are added
// Example: import { Human } from './human.js';

/**
 * All available character races
 * @type {Object.<string, Race>}
 */
export const races = {
  // Races will be added here as individual files are created
  // Example: human: Human,
};

/**
 * Get all available race names
 * @returns {string[]} Array of race names
 */
export const getRaceNames = () => Object.keys(races);

/**
 * Get a specific race by name
 * @param {string} raceName - The name of the race
 * @returns {Race|undefined} The race object or undefined if not found
 */
export const getRace = (raceName) => races[raceName];
