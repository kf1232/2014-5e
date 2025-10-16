/**
 * @fileoverview Character entry component with create/import options
 */

"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCharacter } from '../../../context/CharacterContext.js';
import { importCharacterFromFile } from '../../../lib/storage/importExport.js';
import Button from '../../ui/Button/index.js';
import Card from '../../ui/Card/index.js';
import styles from './CharacterEntry.module.css';

/**
 * Character entry component
 * @returns {JSX.Element} Character entry component
 */
export default function CharacterEntry() {
  const router = useRouter();
  const { resetCharacter } = useCharacter();
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState('');
  const [customLevel, setCustomLevel] = useState(1);
  const fileInputRef = useRef(null);

  /**
   * Handle creating a new character
   * @param {number} level - Starting level (optional)
   */
  const handleCreateCharacter = (level = 1) => {
    resetCharacter();
    // Navigate to character builder with level parameter
    router.push(`/character?level=${level}`);
  };

  /**
   * Handle importing a character from file
   * @param {Event} event - File input change event
   */
  const handleImportCharacter = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsImporting(true);
    setImportError('');

    try {
      const character = await importCharacterFromFile(file);
      if (character) {
        // Character will be automatically loaded by the context
        router.push('/character');
      } else {
        setImportError('Failed to import character. Please check the file format.');
      }
    } catch (error) {
      console.error('Import error:', error);
      setImportError('An error occurred while importing the character.');
    } finally {
      setIsImporting(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  /**
   * Trigger file input click
   */
  const triggerFileImport = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  /**
   * Handle level input change
   * @param {Event} event - Input change event
   */
  const handleLevelChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 20) {
      setCustomLevel(value);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>D&D 5e Character Builder</h1>
        <p className={styles.subtitle}>
          Build your character
        </p>
      </div>

      <div className={styles.options}>
        <Card variant="elevated" className={styles.optionCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Start at Level 1</h2>
            <p className={styles.cardDescription}>
              Begin your adventure
            </p>
            <Button
              variant="primary"
              size="large"
              onClick={() => handleCreateCharacter(1)}
              className={styles.actionButton}
            >
              Create Character
            </Button>
          </div>
        </Card>

        <Card variant="elevated" className={styles.optionCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Start at Level {customLevel}</h2>
            <p className={styles.cardDescription}>
              Join an ongoing campaign
            </p>
            <div className={styles.levelInputContainer}>
              <input
                id="level-slider"
                type="range"
                min="1"
                max="20"
                step="1"
                value={customLevel}
                onChange={handleLevelChange}
                className={styles.levelSlider}
                aria-label="Character level"
              />
              <Button
                variant="primary"
                size="large"
                onClick={() => handleCreateCharacter(customLevel)}
                className={styles.actionButton}
              >
                Create Character
              </Button>
            </div>
          </div>
        </Card>

        <Card variant="elevated" className={styles.optionCard}>
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>Continue Your Story</h2>
            <p className={styles.cardDescription}>
              Return to the story
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportCharacter}
              className={styles.hiddenInput}
            />
            <Button
              variant="secondary"
              size="large"
              onClick={triggerFileImport}
              disabled={isImporting}
              className={styles.actionButton}
            >
              {isImporting ? 'Loading...' : 'Import Character'}
            </Button>
            {importError && (
              <p className={styles.errorMessage}>{importError}</p>
            )}
          </div>
        </Card>
      </div>

      <div className={styles.footer}>
        <p className={styles.footerText}>
          Your character data is automatically saved locally and can be exported at any time.
        </p>
      </div>
    </div>
  );
}
