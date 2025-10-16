/**
 * @fileoverview D&D 5e skill modifier calculations
 */

/**
 * Calculate skill modifier
 * @param {number} abilityModifier - Associated ability modifier
 * @param {boolean} proficient - Whether proficient in the skill
 * @param {number} proficiencyBonus - Proficiency bonus
 * @param {number} expertiseBonus - Expertise bonus (double proficiency, optional)
 * @returns {number} Total skill modifier
 */
export function calculateSkillModifier(abilityModifier, proficient, proficiencyBonus, expertiseBonus = 0) {
  if (typeof abilityModifier !== 'number') {
    throw new Error('Ability modifier must be a number');
  }
  if (typeof proficient !== 'boolean') {
    throw new Error('Proficient must be a boolean');
  }
  if (typeof proficiencyBonus !== 'number') {
    throw new Error('Proficiency bonus must be a number');
  }
  if (typeof expertiseBonus !== 'number') {
    throw new Error('Expertise bonus must be a number');
  }

  const proficiency = proficient ? proficiencyBonus + expertiseBonus : 0;
  return abilityModifier + proficiency;
}

/**
 * Calculate passive skill score
 * @param {number} abilityModifier - Associated ability modifier
 * @param {boolean} proficient - Whether proficient in the skill
 * @param {number} proficiencyBonus - Proficiency bonus
 * @param {number} expertiseBonus - Expertise bonus (optional)
 * @param {number} advantageBonus - Advantage bonus (optional, usually 5)
 * @returns {number} Passive skill score
 */
export function calculatePassiveSkill(abilityModifier, proficient, proficiencyBonus, expertiseBonus = 0, advantageBonus = 0) {
  const skillModifier = calculateSkillModifier(abilityModifier, proficient, proficiencyBonus, expertiseBonus);
  return 10 + skillModifier + advantageBonus;
}

/**
 * Get skill name from skill key
 * @param {string} skillKey - Skill key (e.g., 'athletics', 'acrobatics')
 * @returns {string} Formatted skill name
 */
export function getSkillName(skillKey) {
  const skillNames = {
    athletics: 'Athletics',
    acrobatics: 'Acrobatics',
    sleightOfHand: 'Sleight of Hand',
    stealth: 'Stealth',
    arcana: 'Arcana',
    history: 'History',
    investigation: 'Investigation',
    nature: 'Nature',
    religion: 'Religion',
    animalHandling: 'Animal Handling',
    insight: 'Insight',
    medicine: 'Medicine',
    perception: 'Perception',
    survival: 'Survival',
    deception: 'Deception',
    intimidation: 'Intimidation',
    performance: 'Performance',
    persuasion: 'Persuasion',
  };

  return skillNames[skillKey] || skillKey;
}

/**
 * Get ability score associated with a skill
 * @param {string} skillKey - Skill key
 * @returns {string} Associated ability score
 */
export function getSkillAbility(skillKey) {
  const skillAbilities = {
    athletics: 'strength',
    acrobatics: 'dexterity',
    sleightOfHand: 'dexterity',
    stealth: 'dexterity',
    arcana: 'intelligence',
    history: 'intelligence',
    investigation: 'intelligence',
    nature: 'intelligence',
    religion: 'intelligence',
    animalHandling: 'wisdom',
    insight: 'wisdom',
    medicine: 'wisdom',
    perception: 'wisdom',
    survival: 'wisdom',
    deception: 'charisma',
    intimidation: 'charisma',
    performance: 'charisma',
    persuasion: 'charisma',
  };

  return skillAbilities[skillKey] || 'strength';
}

/**
 * Get all skills grouped by ability score
 * @returns {Object.<string, string[]>} Skills grouped by ability
 */
export function getSkillsByAbility() {
  return {
    strength: ['athletics'],
    dexterity: ['acrobatics', 'sleightOfHand', 'stealth'],
    intelligence: ['arcana', 'history', 'investigation', 'nature', 'religion'],
    wisdom: ['animalHandling', 'insight', 'medicine', 'perception', 'survival'],
    charisma: ['deception', 'intimidation', 'performance', 'persuasion'],
  };
}

/**
 * Calculate all skill modifiers for a character
 * @param {AbilityScores} abilityScores - Character's ability scores
 * @param {AbilityScores} abilityModifiers - Character's ability modifiers
 * @param {SkillProficiencies} skillProficiencies - Character's skill proficiencies
 * @param {number} proficiencyBonus - Character's proficiency bonus
 * @returns {Object.<string, number>} All skill modifiers
 */
export function calculateAllSkillModifiers(abilityScores, abilityModifiers, skillProficiencies, proficiencyBonus) {
  const skillModifiers = {};
  const skillsByAbility = getSkillsByAbility();

  for (const [ability, skills] of Object.entries(skillsByAbility)) {
    const abilityModifier = abilityModifiers[ability];
    
    for (const skill of skills) {
      const proficient = skillProficiencies[skill] || false;
      skillModifiers[skill] = calculateSkillModifier(abilityModifier, proficient, proficiencyBonus);
    }
  }

  return skillModifiers;
}

/**
 * Get skill check result description
 * @param {number} total - Total skill check result
 * @returns {string} Description of the result
 */
export function getSkillCheckDescription(total) {
  if (total >= 30) return 'Nearly Impossible';
  if (total >= 25) return 'Very Hard';
  if (total >= 20) return 'Hard';
  if (total >= 15) return 'Moderate';
  if (total >= 10) return 'Easy';
  return 'Very Easy';
}
