/**
 * @fileoverview JSDoc type definitions for D&D 5e character data structure
 */

/**
 * @typedef {Object} Character
 * @property {string} id - Unique identifier for the character
 * @property {string} name - Character's name
 * @property {string} race - Character's race
 * @property {string} class - Character's class
 * @property {number} level - Character's level (1-20)
 * @property {AbilityScores} abilityScores - Character's ability scores
 * @property {AbilityScores} abilityModifiers - Calculated ability modifiers
 * @property {number} proficiencyBonus - Proficiency bonus based on level
 * @property {SkillProficiencies} skillProficiencies - Skills the character is proficient in
 * @property {Equipment[]} equipment - Character's equipment and inventory
 * @property {Spell[]} spells - Character's known spells
 * @property {Object} spellSlots - Available spell slots by level
 * @property {number} hitPoints - Current hit points
 * @property {number} maxHitPoints - Maximum hit points
 * @property {number} armorClass - Armor class
 * @property {number} initiative - Initiative modifier
 * @property {number} speed - Movement speed in feet
 * @property {string} background - Character's background
 * @property {string} alignment - Character's alignment
 * @property {string} playerName - Name of the player
 * @property {string} notes - Additional notes about the character
 * @property {Date} createdAt - When the character was created
 * @property {Date} updatedAt - When the character was last updated
 */

/**
 * @typedef {Object} AbilityScores
 * @property {number} strength - Strength score
 * @property {number} dexterity - Dexterity score
 * @property {number} constitution - Constitution score
 * @property {number} intelligence - Intelligence score
 * @property {number} wisdom - Wisdom score
 * @property {number} charisma - Charisma score
 */

/**
 * @typedef {Object} SkillProficiencies
 * @property {boolean} athletics - Athletics proficiency
 * @property {boolean} acrobatics - Acrobatics proficiency
 * @property {boolean} sleightOfHand - Sleight of Hand proficiency
 * @property {boolean} stealth - Stealth proficiency
 * @property {boolean} arcana - Arcana proficiency
 * @property {boolean} history - History proficiency
 * @property {boolean} investigation - Investigation proficiency
 * @property {boolean} nature - Nature proficiency
 * @property {boolean} religion - Religion proficiency
 * @property {boolean} animalHandling - Animal Handling proficiency
 * @property {boolean} insight - Insight proficiency
 * @property {boolean} medicine - Medicine proficiency
 * @property {boolean} perception - Perception proficiency
 * @property {boolean} survival - Survival proficiency
 * @property {boolean} deception - Deception proficiency
 * @property {boolean} intimidation - Intimidation proficiency
 * @property {boolean} performance - Performance proficiency
 * @property {boolean} persuasion - Persuasion proficiency
 */

/**
 * @typedef {Object} Equipment
 * @property {string} id - Unique identifier for the equipment item
 * @property {string} name - Name of the equipment
 * @property {string} type - Type of equipment (weapon, armor, gear, tool)
 * @property {string} category - Category within the type
 * @property {number} quantity - Number of items
 * @property {number} weight - Weight in pounds
 * @property {number} cost - Cost in gold pieces
 * @property {string} description - Description of the equipment
 * @property {Object} properties - Special properties (for weapons/armor)
 * @property {boolean} equipped - Whether the item is currently equipped
 */

/**
 * @typedef {Object} Spell
 * @property {string} id - Unique identifier for the spell
 * @property {string} name - Name of the spell
 * @property {number} level - Spell level (0 for cantrips)
 * @property {string} school - School of magic
 * @property {string} castingTime - Casting time
 * @property {string} range - Spell range
 * @property {string} components - Spell components (V, S, M)
 * @property {string} duration - Spell duration
 * @property {string} description - Spell description
 * @property {string[]} classes - Classes that can cast this spell
 * @property {boolean} ritual - Whether the spell can be cast as a ritual
 * @property {boolean} concentration - Whether the spell requires concentration
 */

/**
 * @typedef {Object} SpellSlots
 * @property {number} 0 - Number of cantrips known
 * @property {number} 1 - Number of 1st level spell slots
 * @property {number} 2 - Number of 2nd level spell slots
 * @property {number} 3 - Number of 3rd level spell slots
 * @property {number} 4 - Number of 4th level spell slots
 * @property {number} 5 - Number of 5th level spell slots
 * @property {number} 6 - Number of 6th level spell slots
 * @property {number} 7 - Number of 7th level spell slots
 * @property {number} 8 - Number of 8th level spell slots
 * @property {number} 9 - Number of 9th level spell slots
 */
