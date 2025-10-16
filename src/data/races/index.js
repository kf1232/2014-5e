/**
 * @fileoverview Exports all D&D 5e character races
 * Races are added as individual files and exported here
 */

// Import races
import { Dragonborn } from './dragonborn.js';
import { Dwarf } from './dwarf/index.js';
import { DwarfHill } from './dwarf/hill.js';
import { DwarfMountain } from './dwarf/mountain.js';
import { Elf } from './elf/index.js';
import { ElfDrow } from './elf/drow.js';
import { ElfHigh } from './elf/high.js';
import { ElfWood } from './elf/wood.js';
import { Gnome } from './gnome/index.js';
import { GnomeForest } from './gnome/forest.js';
import { GnomeRock } from './gnome/rock.js';
import { HalfElf } from './half-elf.js';
import { HalfOrc } from './half-orc.js';
import { Halfling } from './halfling/index.js';
import { HalflingLightfoot } from './halfling/lightfoot.js';
import { HalflingStout } from './halfling/stout.js';
import { Human } from './human/index.js';
import { HumanVariant } from './human/variant.js';
import { Tiefling } from './tiefling.js';

/**
 * All available character races
 * @type {Object.<string, Race>}
 */
export const races = {
  dragonborn: Dragonborn,
  dwarf: Dwarf,
  elf: Elf,
  gnome: Gnome,
  'half-elf': HalfElf,
  'half-orc': HalfOrc,
  halfling: Halfling,
  'human': Human,
  'human-variant': HumanVariant,
  tiefling: Tiefling,
};

/**
 * All available subraces
 * @type {Object.<string, Subrace>}
 */
export const subraces = {
  'dwarf-hill': DwarfHill,
  'dwarf-mountain': DwarfMountain,
  'elf-drow': ElfDrow,
  'elf-high': ElfHigh,
  'elf-wood': ElfWood,
  'gnome-forest': GnomeForest,
  'gnome-rock': GnomeRock,
  'halfling-lightfoot': HalflingLightfoot,
  'halfling-stout': HalflingStout,
};

/**
 * Get all available race IDs
 * @returns {string[]} Array of race IDs
 */
export const getRaceIds = () => Object.keys(races);

/**
 * Get all available race names
 * @returns {string[]} Array of race names
 */
export const getRaceNames = () => Object.values(races).map(race => race.name);

/**
 * Get a specific race by ID
 * @param {string} raceId - The race ID
 * @returns {Race|undefined} The race object or undefined if not found
 */
export const getRace = (raceId) => races[raceId];

/**
 * Get a specific subrace by ID
 * @param {string} subraceId - The subrace ID
 * @returns {Subrace|undefined} The subrace object or undefined if not found
 */
export const getSubrace = (subraceId) => subraces[subraceId];

/**
 * Get all subraces for a specific race
 * @param {string} raceId - The race ID
 * @returns {Subrace[]} Array of subrace objects
 */
export const getSubracesForRace = (raceId) => {
  const race = races[raceId];
  if (!race || !race.subraces) return [];
  
  return race.subraces
    .map(subraceId => subraces[subraceId])
    .filter(Boolean);
};

/**
 * Check if a race has subraces
 * @param {string} raceId - The race ID
 * @returns {boolean} True if the race has subraces
 */
export const hasSubraces = (raceId) => {
  const race = races[raceId];
  return race && Array.isArray(race.subraces) && race.subraces.length > 0;
};
