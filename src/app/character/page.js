/**
 * @fileoverview Character builder page
 */

"use client";

import { useCharacter } from '../../context/CharacterContext.js';
import Card from '../../components/ui/Card/index.js';
import Button from '../../components/ui/Button/index.js';
import styles from './page.module.css';

export default function CharacterPage() {
  const { character, updateCharacter } = useCharacter();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Character Builder</h1>
        <p className={styles.subtitle}>
          Build and customize your D&D 5e character
        </p>
      </div>

      <div className={styles.content}>
        <Card variant="elevated" className={styles.characterCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Character Information</h2>
            <div className={styles.characterInfo}>
              <div className={styles.infoItem}>
                <label className={styles.label}>Name:</label>
                <span className={styles.value}>{character.name || 'Unnamed Character'}</span>
              </div>
              <div className={styles.infoItem}>
                <label className={styles.label}>Race:</label>
                <span className={styles.value}>{character.race || 'Not selected'}</span>
              </div>
              <div className={styles.infoItem}>
                <label className={styles.label}>Class:</label>
                <span className={styles.value}>{character.class || 'Not selected'}</span>
              </div>
              <div className={styles.infoItem}>
                <label className={styles.label}>Level:</label>
                <span className={styles.value}>{character.level}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card variant="elevated" className={styles.abilitiesCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Ability Scores</h2>
            <div className={styles.abilitiesGrid}>
              {Object.entries(character.abilityScores).map(([ability, score]) => (
                <div key={ability} className={styles.abilityItem}>
                  <label className={styles.abilityLabel}>
                    {ability.charAt(0).toUpperCase() + ability.slice(1)}
                  </label>
                  <div className={styles.abilityValue}>
                    <span className={styles.score}>{score}</span>
                    <span className={styles.modifier}>
                      ({character.abilityModifiers[ability] >= 0 ? '+' : ''}{character.abilityModifiers[ability]})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className={styles.actions}>
          <Button
            variant="secondary"
            onClick={() => window.history.back()}
          >
            Back to Home
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              // Placeholder for future character editing
              console.log('Edit character functionality coming soon');
            }}
          >
            Edit Character
          </Button>
        </div>
      </div>
    </div>
  );
}
