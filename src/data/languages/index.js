/**
 * @fileoverview D&D 5e 2014 languages system
 * All standard and exotic languages from the Player's Handbook
 */

/**
 * @typedef {Object} Language
 * @property {string} id - Unique identifier for the language
 * @property {string} name - Display name of the language
 * @property {string} script - Writing script used (if any)
 * @property {string} type - Language type (standard, exotic)
 * @property {string[]} typicalSpeakers - Common speakers of this language
 * @property {string} description - Brief description
 */

/**
 * Standard languages - commonly spoken across the realm
 * @type {Object.<string, Language>}
 */
export const standardLanguages = {
  common: {
    id: 'common',
    name: 'Common',
    script: 'Common',
    type: 'standard',
    typicalSpeakers: ['Humans'],
    description: 'The most widespread language, used for trade and diplomacy across many lands.'
  },
  dwarvish: {
    id: 'dwarvish',
    name: 'Dwarvish',
    script: 'Dwarvish',
    type: 'standard',
    typicalSpeakers: ['Dwarves'],
    description: 'A harsh, guttural language full of hard consonants and guttural sounds.'
  },
  elvish: {
    id: 'elvish',
    name: 'Elvish',
    script: 'Elvish',
    type: 'standard',
    typicalSpeakers: ['Elves'],
    description: 'A fluid language with subtle intonations and intricate grammar.'
  },
  giant: {
    id: 'giant',
    name: 'Giant',
    script: 'Dwarvish',
    type: 'standard',
    typicalSpeakers: ['Ogres', 'Giants'],
    description: 'A loud, booming language used by giants and their kin.'
  },
  gnomish: {
    id: 'gnomish',
    name: 'Gnomish',
    script: 'Dwarvish',
    type: 'standard',
    typicalSpeakers: ['Gnomes'],
    description: 'A language that uses technical terms and hard consonants.'
  },
  goblin: {
    id: 'goblin',
    name: 'Goblin',
    script: 'Dwarvish',
    type: 'standard',
    typicalSpeakers: ['Goblinoids'],
    description: 'A harsh language with numerous harsh consonants.'
  },
  halfling: {
    id: 'halfling',
    name: 'Halfling',
    script: 'Common',
    type: 'standard',
    typicalSpeakers: ['Halflings'],
    description: 'A language that borrows from other languages and has a pleasant tone.'
  },
  orc: {
    id: 'orc',
    name: 'Orc',
    script: 'Dwarvish',
    type: 'standard',
    typicalSpeakers: ['Orcs'],
    description: 'A guttural language with harsh sounds and short words.'
  }
};

/**
 * Exotic languages - rare and unusual languages
 * @type {Object.<string, Language>}
 */
export const exoticLanguages = {
  abyssal: {
    id: 'abyssal',
    name: 'Abyssal',
    script: 'Infernal',
    type: 'exotic',
    typicalSpeakers: ['Demons'],
    description: 'The chaotic language of demons from the Abyss.'
  },
  celestial: {
    id: 'celestial',
    name: 'Celestial',
    script: 'Celestial',
    type: 'exotic',
    typicalSpeakers: ['Celestials'],
    description: 'The melodic language of celestial beings and angels.'
  },
  draconic: {
    id: 'draconic',
    name: 'Draconic',
    script: 'Draconic',
    type: 'exotic',
    typicalSpeakers: ['Dragons', 'Dragonborn'],
    description: 'One of the oldest languages, used by dragons and their descendants.'
  },
  deepSpeech: {
    id: 'deepSpeech',
    name: 'Deep Speech',
    script: null,
    type: 'exotic',
    typicalSpeakers: ['Mind Flayers', 'Beholders'],
    description: 'An alien language spoken by aberrations from the Far Realm.'
  },
  infernal: {
    id: 'infernal',
    name: 'Infernal',
    script: 'Infernal',
    type: 'exotic',
    typicalSpeakers: ['Devils'],
    description: 'The ordered language of devils from the Nine Hells.'
  },
  primordial: {
    id: 'primordial',
    name: 'Primordial',
    script: 'Dwarvish',
    type: 'exotic',
    typicalSpeakers: ['Elementals'],
    description: 'The language of elementals, with four dialects: Aquan, Auran, Ignan, and Terran.'
  },
  sylvan: {
    id: 'sylvan',
    name: 'Sylvan',
    script: 'Elvish',
    type: 'exotic',
    typicalSpeakers: ['Fey creatures'],
    description: 'The language of the Feywild and its inhabitants.'
  },
  undercommon: {
    id: 'undercommon',
    name: 'Undercommon',
    script: 'Elvish',
    type: 'exotic',
    typicalSpeakers: ['Underdark traders'],
    description: 'The trade language of the Underdark.'
  }
};

/**
 * All languages combined
 * @type {Object.<string, Language>}
 */
export const languages = {
  ...standardLanguages,
  ...exoticLanguages
};

/**
 * Get all available language IDs
 * @returns {string[]} Array of language IDs
 */
export const getLanguageIds = () => Object.keys(languages);

/**
 * Get all standard language IDs
 * @returns {string[]} Array of standard language IDs
 */
export const getStandardLanguageIds = () => Object.keys(standardLanguages);

/**
 * Get all exotic language IDs
 * @returns {string[]} Array of exotic language IDs
 */
export const getExoticLanguageIds = () => Object.keys(exoticLanguages);

/**
 * Get a specific language by ID
 * @param {string} languageId - The language ID
 * @returns {Language|undefined} The language object or undefined if not found
 */
export const getLanguage = (languageId) => languages[languageId];

/**
 * Get multiple languages by IDs
 * @param {string[]} languageIds - Array of language IDs
 * @returns {Language[]} Array of language objects
 */
export const getLanguages = (languageIds) => {
  return languageIds
    .map(id => languages[id])
    .filter(Boolean);
};

/**
 * Check if a language exists
 * @param {string} languageId - The language ID to check
 * @returns {boolean} True if the language exists
 */
export const hasLanguage = (languageId) => languageId in languages;
