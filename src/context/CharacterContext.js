/**
 * @fileoverview React Context for managing single character state
 */

"use client";

import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadCharacter, saveCharacter } from '../lib/storage/localStorage.js';

/**
 * Character Context for managing character state
 */
export const CharacterContext = createContext();

/**
 * Character action types
 */
export const CHARACTER_ACTIONS = {
  LOAD_CHARACTER: 'LOAD_CHARACTER',
  UPDATE_CHARACTER: 'UPDATE_CHARACTER',
  UPDATE_ABILITY_SCORE: 'UPDATE_ABILITY_SCORE',
  UPDATE_SKILL_PROFICIENCY: 'UPDATE_SKILL_PROFICIENCY',
  ADD_EQUIPMENT: 'ADD_EQUIPMENT',
  REMOVE_EQUIPMENT: 'REMOVE_EQUIPMENT',
  UPDATE_EQUIPMENT: 'UPDATE_EQUIPMENT',
  ADD_SPELL: 'ADD_SPELL',
  REMOVE_SPELL: 'REMOVE_SPELL',
  UPDATE_SPELL_SLOTS: 'UPDATE_SPELL_SLOTS',
  RESET_CHARACTER: 'RESET_CHARACTER',
};

/**
 * Initial character state
 * @type {Character}
 */
const initialCharacter = {
  id: '',
  name: '',
  race: '',
  class: '',
  level: 1,
  abilityScores: {
    strength: 10,
    dexterity: 10,
    constitution: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10,
  },
  abilityModifiers: {
    strength: 0,
    dexterity: 0,
    constitution: 0,
    intelligence: 0,
    wisdom: 0,
    charisma: 0,
  },
  proficiencyBonus: 2,
  skillProficiencies: {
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
  },
  equipment: [],
  spells: [],
  spellSlots: {
    0: 0, // Cantrips known
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  },
  hitPoints: 0,
  maxHitPoints: 0,
  armorClass: 10,
  initiative: 0,
  speed: 30,
  background: '',
  alignment: '',
  playerName: '',
  notes: '',
  createdAt: new Date(),
  updatedAt: new Date(),
};

/**
 * Character reducer function
 * @param {Character} state - Current character state
 * @param {Object} action - Action to perform
 * @returns {Character} New character state
 */
function characterReducer(state, action) {
  switch (action.type) {
    case CHARACTER_ACTIONS.LOAD_CHARACTER:
      return {
        ...action.payload,
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.UPDATE_CHARACTER:
      return {
        ...state,
        ...action.payload,
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.UPDATE_ABILITY_SCORE:
      return {
        ...state,
        abilityScores: {
          ...state.abilityScores,
          [action.payload.ability]: action.payload.value,
        },
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.UPDATE_SKILL_PROFICIENCY:
      return {
        ...state,
        skillProficiencies: {
          ...state.skillProficiencies,
          [action.payload.skill]: action.payload.proficient,
        },
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.ADD_EQUIPMENT:
      return {
        ...state,
        equipment: [...state.equipment, action.payload],
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.REMOVE_EQUIPMENT:
      return {
        ...state,
        equipment: state.equipment.filter(item => item.id !== action.payload.id),
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.UPDATE_EQUIPMENT:
      return {
        ...state,
        equipment: state.equipment.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        ),
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.ADD_SPELL:
      return {
        ...state,
        spells: [...state.spells, action.payload],
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.REMOVE_SPELL:
      return {
        ...state,
        spells: state.spells.filter(spell => spell.id !== action.payload.id),
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.UPDATE_SPELL_SLOTS:
      return {
        ...state,
        spellSlots: {
          ...state.spellSlots,
          ...action.payload,
        },
        updatedAt: new Date(),
      };

    case CHARACTER_ACTIONS.RESET_CHARACTER:
      return {
        ...initialCharacter,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

    default:
      return state;
  }
}

/**
 * Character Provider component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @returns {JSX.Element} Character context provider
 */
export function CharacterProvider({ children }) {
  const [character, dispatch] = useReducer(characterReducer, initialCharacter);

  // Load character from localStorage on mount
  useEffect(() => {
    const savedCharacter = loadCharacter();
    if (savedCharacter) {
      dispatch({
        type: CHARACTER_ACTIONS.LOAD_CHARACTER,
        payload: savedCharacter,
      });
    } else {
      // Initialize with a new character if none exists
      dispatch({
        type: CHARACTER_ACTIONS.RESET_CHARACTER,
      });
    }
  }, []);

  // Save character to localStorage whenever it changes
  useEffect(() => {
    if (character.id) {
      saveCharacter(character);
    }
  }, [character]);

  /**
   * Update character with new data
   * @param {Partial<Character>} updates - Character updates
   */
  const updateCharacter = (updates) => {
    dispatch({
      type: CHARACTER_ACTIONS.UPDATE_CHARACTER,
      payload: updates,
    });
  };

  /**
   * Update an ability score
   * @param {string} ability - Ability score name
   * @param {number} value - New ability score value
   */
  const updateAbilityScore = (ability, value) => {
    dispatch({
      type: CHARACTER_ACTIONS.UPDATE_ABILITY_SCORE,
      payload: { ability, value },
    });
  };

  /**
   * Update skill proficiency
   * @param {string} skill - Skill name
   * @param {boolean} proficient - Whether the character is proficient
   */
  const updateSkillProficiency = (skill, proficient) => {
    dispatch({
      type: CHARACTER_ACTIONS.UPDATE_SKILL_PROFICIENCY,
      payload: { skill, proficient },
    });
  };

  /**
   * Add equipment to character
   * @param {Equipment} equipment - Equipment to add
   */
  const addEquipment = (equipment) => {
    dispatch({
      type: CHARACTER_ACTIONS.ADD_EQUIPMENT,
      payload: { ...equipment, id: crypto.randomUUID() },
    });
  };

  /**
   * Remove equipment from character
   * @param {string} equipmentId - ID of equipment to remove
   */
  const removeEquipment = (equipmentId) => {
    dispatch({
      type: CHARACTER_ACTIONS.REMOVE_EQUIPMENT,
      payload: { id: equipmentId },
    });
  };

  /**
   * Update equipment
   * @param {string} equipmentId - ID of equipment to update
   * @param {Partial<Equipment>} updates - Equipment updates
   */
  const updateEquipment = (equipmentId, updates) => {
    dispatch({
      type: CHARACTER_ACTIONS.UPDATE_EQUIPMENT,
      payload: { id: equipmentId, updates },
    });
  };

  /**
   * Add spell to character
   * @param {Spell} spell - Spell to add
   */
  const addSpell = (spell) => {
    dispatch({
      type: CHARACTER_ACTIONS.ADD_SPELL,
      payload: { ...spell, id: crypto.randomUUID() },
    });
  };

  /**
   * Remove spell from character
   * @param {string} spellId - ID of spell to remove
   */
  const removeSpell = (spellId) => {
    dispatch({
      type: CHARACTER_ACTIONS.REMOVE_SPELL,
      payload: { id: spellId },
    });
  };

  /**
   * Update spell slots
   * @param {Object} spellSlots - New spell slot values
   */
  const updateSpellSlots = (spellSlots) => {
    dispatch({
      type: CHARACTER_ACTIONS.UPDATE_SPELL_SLOTS,
      payload: spellSlots,
    });
  };

  /**
   * Reset character to initial state
   */
  const resetCharacter = () => {
    dispatch({
      type: CHARACTER_ACTIONS.RESET_CHARACTER,
    });
  };

  const value = {
    character,
    updateCharacter,
    updateAbilityScore,
    updateSkillProficiency,
    addEquipment,
    removeEquipment,
    updateEquipment,
    addSpell,
    removeSpell,
    updateSpellSlots,
    resetCharacter,
  };

  return (
    <CharacterContext.Provider value={value}>
      {children}
    </CharacterContext.Provider>
  );
}

/**
 * Hook to use character context
 * @returns {Object} Character context value
 */
export function useCharacter() {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacter must be used within a CharacterProvider');
  }
  return context;
}
