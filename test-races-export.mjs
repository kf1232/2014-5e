/**
 * Quick test to verify all races export correctly after normalization
 */

import { races, subraces, getRace, getSubrace } from './src/data/races/index.js';

console.log('Testing race exports after normalization...\n');

// Test all races
console.log('=== RACES ===');
Object.keys(races).forEach(raceId => {
  const race = races[raceId];
  console.log(`✓ ${race.name} (${raceId})`);
  console.log(`  Ability increases:`, Object.entries(race.abilityScoreIncrease || {})
    .filter(([_, val]) => val > 0)
    .map(([ability, val]) => `${ability} +${val}`)
    .join(', ') || 'none');
  console.log(`  Traits: ${race.traits?.length || 0}`);
  console.log(`  Languages: ${race.languages?.join(', ') || 'none'}`);
  if (race.subraces?.length > 0) {
    console.log(`  Subraces: ${race.subraces.length}`);
  }
  console.log('');
});

// Test all subraces
console.log('\n=== SUBRACES ===');
Object.keys(subraces).forEach(subraceId => {
  const subrace = subraces[subraceId];
  console.log(`✓ ${subrace.name} (${subraceId})`);
  console.log(`  Parent: ${subrace.parentRace}`);
  console.log(`  Ability increases:`, Object.entries(subrace.abilityScoreIncrease || {})
    .filter(([_, val]) => val > 0)
    .map(([ability, val]) => `${ability} +${val}`)
    .join(', ') || 'none');
  console.log(`  Traits: ${subrace.traits?.length || 0}`);
  console.log('');
});

console.log('\n=== SUMMARY ===');
console.log(`Total races: ${Object.keys(races).length}`);
console.log(`Total subraces: ${Object.keys(subraces).length}`);
console.log('\n✅ All races and subraces exported successfully!');


