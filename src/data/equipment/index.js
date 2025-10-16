/**
 * @fileoverview D&D 5e equipment data
 * Contains weapons, armor, adventuring gear, and tools
 */

// Import equipment categories as they are added
// Example: import { weapons } from './weapons.js';

/**
 * All available equipment organized by category
 * @type {Object.<string, Object.<string, Equipment>>}
 */
export const equipment = {
  // Equipment categories will be added here
  // Example: weapons: weapons,
  // armor: armor,
  // adventuringGear: adventuringGear,
  // tools: tools,
};

/**
 * Get all equipment categories
 * @returns {string[]} Array of equipment category names
 */
export const getEquipmentCategories = () => Object.keys(equipment);

/**
 * Get equipment by category
 * @param {string} category - The equipment category
 * @returns {Object.<string, Equipment>|undefined} Equipment in the category or undefined
 */
export const getEquipmentByCategory = (category) => equipment[category];

/**
 * Get a specific piece of equipment
 * @param {string} category - The equipment category
 * @param {string} itemName - The name of the equipment item
 * @returns {Equipment|undefined} The equipment item or undefined if not found
 */
export const getEquipment = (category, itemName) => {
  const categoryEquipment = equipment[category];
  return categoryEquipment ? categoryEquipment[itemName] : undefined;
};
