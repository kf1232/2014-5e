/**
 * @fileoverview Exports all D&D 5e character classes
 * Classes are added as individual files and exported here
 */

// Import classes as they are added
// Example: import { Barbarian } from './barbarian.js';

/**
 * All available character classes
 * @type {Object.<string, Class>}
 */
export const classes = {
  // Classes will be added here as individual files are created
  // Example: barbarian: Barbarian,
};

/**
 * Get all available class names
 * @returns {string[]} Array of class names
 */
export const getClassNames = () => Object.keys(classes);

/**
 * Get a specific class by name
 * @param {string} className - The name of the class
 * @returns {Class|undefined} The class object or undefined if not found
 */
export const getClass = (className) => classes[className];
