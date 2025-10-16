/**
 * @fileoverview Data browser component for displaying D&D 5e game data
 */

"use client";

import { useState, useMemo } from 'react';
import { races, subraces } from '../../../data/races/index.js';
import { classes } from '../../../data/classes/index.js';
import { spells } from '../../../data/spells/index.js';
import { equipment } from '../../../data/equipment/index.js';
import { skills } from '../../../data/skills/index.js';
import { standardLanguages, exoticLanguages } from '../../../data/languages/index.js';
import { physicalDamageTypes, elementalDamageTypes, magicalDamageTypes } from '../../../data/damageTypes/index.js';
import styles from './DataBrowser.module.css';

/**
 * Collapsible section component
 */
const CollapsibleSection = ({ title, children, defaultExpanded = true }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className={styles.collapsible}>
      <button
        className={styles.collapsibleHeader}
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <svg
          className={`${styles.chevronIcon} ${isExpanded ? styles.chevronExpanded : ''}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 10 13 14 9"></polyline>
        </svg>
        <span className={styles.collapsibleTitle}>{title}</span>
      </button>
      {isExpanded && (
        <div className={styles.collapsibleContent}>
          {children}
        </div>
      )}
    </div>
  );
};

/**
 * DataBrowser component
 * @param {Object} props
 * @param {string} props.category - The data category to display
 */
const DataBrowser = ({ category }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Get data based on category
  const getData = () => {
    switch (category) {
      case 'races':
        // Group subraces by parent race
        const subracesByParent = {};
        Object.values(subraces).forEach(subrace => {
          const parentId = subrace.parentRace;
          if (!subracesByParent[parentId]) {
            subracesByParent[parentId] = [];
          }
          subracesByParent[parentId].push(subrace);
        });

        // Process all races
        const processedRaces = Object.values(races).map(race => {
          const raceSubraces = subracesByParent[race.id] || [];
          
          if (raceSubraces.length > 0) {
            // Race has subraces - create enriched versions
            const enrichedSubraces = raceSubraces.map(subrace => ({
              ...race,
              ...subrace,
              // Merge ability score increases
              abilityScoreIncrease: {
                ...race.abilityScoreIncrease,
                ...Object.fromEntries(
                  Object.entries(subrace.abilityScoreIncrease || {})
                    .filter(([, value]) => value !== 0)
                    .map(([key, value]) => [key, (race.abilityScoreIncrease?.[key] || 0) + value])
                )
              },
              // Merge traits
              traits: [
                ...(race.traits || []),
                ...(subrace.traits || [])
              ],
              // Keep subrace-specific data
              subraceName: subrace.name,
              subraceId: subrace.id,
              subraceDescription: subrace.description
            }));

            return {
              ...race,
              hasSubraces: true,
              subraceVariants: enrichedSubraces
            };
          }
          
          // Race has no subraces
          return {
            ...race,
            hasSubraces: false
          };
        }).sort((a, b) => a.name.localeCompare(b.name));
        
        return { 
          title: 'Races', 
          sections: [
            { title: 'All Races & Subraces', data: processedRaces }
          ]
        };
      case 'classes':
        return { 
          title: 'Classes', 
          sections: [{ title: 'Classes', data: Object.values(classes) }],
          emptyMessage: 'No classes have been added yet.'
        };
      case 'spells':
        return { 
          title: 'Spells', 
          sections: Object.entries(spells).map(([level, spellList]) => ({
            title: level === '0' ? 'Cantrips' : `Level ${level} Spells`,
            data: Object.values(spellList)
          })),
          emptyMessage: 'No spells have been added yet.'
        };
      case 'equipment':
        return { 
          title: 'Equipment', 
          sections: Object.entries(equipment).map(([cat, items]) => ({
            title: cat.charAt(0).toUpperCase() + cat.slice(1),
            data: Object.values(items)
          })),
          emptyMessage: 'No equipment has been added yet.'
        };
      case 'skills':
        return { 
          title: 'Skills', 
          sections: [{ title: 'All Skills', data: Object.values(skills) }]
        };
      case 'languages':
        return { 
          title: 'Languages', 
          sections: [
            { title: 'Standard Languages', data: Object.values(standardLanguages) },
            { title: 'Exotic Languages', data: Object.values(exoticLanguages) }
          ]
        };
      case 'damageTypes':
        return { 
          title: 'Damage Types', 
          sections: [
            { title: 'Physical Damage', data: Object.values(physicalDamageTypes) },
            { title: 'Elemental Damage', data: Object.values(elementalDamageTypes) },
            { title: 'Magical Damage', data: Object.values(magicalDamageTypes) }
          ]
        };
      default:
        return { title: 'Unknown Category', sections: [], emptyMessage: 'Category not found.' };
    }
  };

  const { title, sections, emptyMessage } = getData();

  // Filter data based on search query
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;

    return sections
      .map(section => ({
        ...section,
        data: section.data.filter(item => {
          const searchLower = searchQuery.toLowerCase();
          return (
            item.name?.toLowerCase().includes(searchLower) ||
            item.description?.toLowerCase().includes(searchLower) ||
            item.id?.toLowerCase().includes(searchLower)
          );
        })
      }))
      .filter(section => section.data.length > 0);
  }, [sections, searchQuery]);

  const hasData = sections.some(section => section.data.length > 0);

  return (
    <div className={styles.browser}>
      {hasData && (
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      )}

      {!hasData && emptyMessage ? (
        <div className={styles.emptyState}>
          <p>{emptyMessage}</p>
        </div>
      ) : filteredSections.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No results found for "{searchQuery}"</p>
        </div>
      ) : (
        filteredSections.map((section, idx) => (
          <div key={idx} className={styles.section}>
            <h3 className={styles.sectionTitle}>{section.title}</h3>
            <div className={styles.items}>
              {section.data.map((item, itemIdx) => (
                <DataItem key={item.id || itemIdx} item={item} category={category} />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

/**
 * Individual data item component
 */
const DataItem = ({ item, category }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedSubrace, setSelectedSubrace] = useState(0); // Index of selected subrace

  // Get the current race data to display (either the base race or selected subrace)
  const getCurrentRaceData = () => {
    if (category === 'races' && item.hasSubraces && item.subraceVariants) {
      return item.subraceVariants[selectedSubrace];
    }
    return item;
  };

  const renderItemContent = () => {
    switch (category) {
      case 'races':
        const currentData = getCurrentRaceData();
        const displayName = item.hasSubraces && currentData.subraceName 
          ? currentData.subraceName 
          : item.name;

        return (
          <>
            <button
              className={styles.itemHeader}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              <div className={styles.itemHeaderContent}>
                <div className={styles.itemTitleRow}>
                  <svg
                    className={`${styles.expandIcon} ${isExpanded ? styles.expandIconOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 10 13 14 9"></polyline>
                  </svg>
                  <h4 className={styles.itemName}>{item.name}</h4>
                  {currentData.source && (
                    <span className={styles.sourceTag}>
                      {currentData.source} {currentData.page && `p${currentData.page}`}
                    </span>
                  )}
                </div>
                {/* Quick Stats Preview */}
                <div className={styles.quickStatsPreview}>
                  {currentData.abilityScoreIncrease && (
                    <span className={styles.statPreview}>
                      {Object.entries(currentData.abilityScoreIncrease)
                        .filter(([, value]) => value !== 0)
                        .map(([ability, value]) => 
                          `${ability.charAt(0).toUpperCase() + ability.slice(1)} +${value}`
                        )
                        .join('; ')}
                    </span>
                  )}
                  {currentData.size && <span className={styles.statPreview}>• {currentData.size}</span>}
                  {currentData.speed && <span className={styles.statPreview}>• {currentData.speed} ft</span>}
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className={styles.itemExpandedContent}>
                {/* Subrace Selector */}
                {item.hasSubraces && item.subraceVariants && item.subraceVariants.length > 0 && (
                  <div className={styles.subraceSelector}>
                    {item.subraceVariants.map((variant, idx) => (
                      <button
                        key={variant.subraceId || idx}
                        className={`${styles.subraceTab} ${selectedSubrace === idx ? styles.subraceTabActive : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSubrace(idx);
                        }}
                      >
                        {variant.subraceName}
                      </button>
                    ))}
                  </div>
                )}

                {/* Quick Stats */}
                <div className={styles.quickStats}>
                  {currentData.abilityScoreIncrease && (
                    <div className={styles.statBlock}>
                      <strong>Ability Scores:</strong>{' '}
                      {Object.entries(currentData.abilityScoreIncrease)
                        .filter(([, value]) => value !== 0)
                        .map(([ability, value]) => 
                          `${ability.charAt(0).toUpperCase() + ability.slice(1)} +${value}`
                        )
                        .join('; ')}
                    </div>
                  )}
                  {currentData.size && (
                    <div className={styles.statBlock}>
                      <strong>Size:</strong> {currentData.size}
                    </div>
                  )}
                  {currentData.speed && (
                    <div className={styles.statBlock}>
                      <strong>Speed:</strong> {currentData.speed} feet
                    </div>
                  )}
                </div>

                {/* Subrace-specific description (if exists) */}
                {currentData.subraceDescription && (
                  <p className={styles.itemDescription}>{currentData.subraceDescription}</p>
                )}

                {/* Base race description */}
                {item.description && (
                  <p className={styles.itemDescription}>{item.description}</p>
                )}

                {/* Detailed Traits */}
                <div className={styles.traitsList}>
                  {/* Age */}
                  {currentData.age && (
                    <div className={styles.trait}>
                      <strong className={styles.traitName}>Age.</strong>{' '}
                      {typeof currentData.age === 'object' 
                        ? `${currentData.age.maturity}${currentData.age.max ? `, but they can live up to ${currentData.age.max} years.` : '.'}`
                        : currentData.age}
                    </div>
                  )}

                  {/* Size details */}
                  {currentData.sizeDescription && (
                    <div className={styles.trait}>
                      <strong className={styles.traitName}>Size.</strong>{' '}
                      {currentData.sizeDescription}
                    </div>
                  )}

                  {/* Alignment */}
                  {currentData.alignment && (
                    <div className={styles.trait}>
                      <strong className={styles.traitName}>Alignment.</strong>{' '}
                      {currentData.alignment}
                    </div>
                  )}

                  {/* Traits */}
                  {currentData.traits && currentData.traits.map((trait, idx) => (
                    <div key={idx} className={styles.trait}>
                      <strong className={styles.traitName}>{trait.name}.</strong>{' '}
                      {trait.description}
                    </div>
                  ))}

                  {/* Languages */}
                  {currentData.languages && currentData.languages.length > 0 && (
                    <div className={styles.trait}>
                      <strong className={styles.traitName}>Languages.</strong>{' '}
                      You can speak, read, and write {currentData.languages.map(lang => 
                        lang.charAt(0).toUpperCase() + lang.slice(1)
                      ).join(' and ')}.
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        );

      case 'skills':
        return (
          <>
            <button
              className={styles.itemHeader}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              <div className={styles.itemHeaderContent}>
                <div className={styles.itemTitleRow}>
                  <svg
                    className={`${styles.expandIcon} ${isExpanded ? styles.expandIconOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 10 13 14 9"></polyline>
                  </svg>
                  <h4 className={styles.itemName}>{item.name}</h4>
                  {item.ability && (
                    <span className={styles.itemSubtitle}>
                      ({item.ability.charAt(0).toUpperCase() + item.ability.slice(1)})
                    </span>
                  )}
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className={styles.itemExpandedContent}>
                {item.description && <p className={styles.itemDescription}>{item.description}</p>}
                {item.commonUses && item.commonUses.length > 0 && (
                  <div className={styles.itemDetail}>
                    <strong>Common Uses:</strong> {item.commonUses.join(', ')}
                  </div>
                )}
              </div>
            )}
          </>
        );

      case 'languages':
        return (
          <>
            <button
              className={styles.itemHeader}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              <div className={styles.itemHeaderContent}>
                <div className={styles.itemTitleRow}>
                  <svg
                    className={`${styles.expandIcon} ${isExpanded ? styles.expandIconOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 10 13 14 9"></polyline>
                  </svg>
                  <h4 className={styles.itemName}>{item.name}</h4>
                  {item.script && (
                    <span className={styles.itemSubtitle}>
                      ({item.script} script)
                    </span>
                  )}
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className={styles.itemExpandedContent}>
                <div className={styles.languageInfo}>
                  {item.script && <p className={styles.itemDetail}><strong>Script:</strong> {item.script}</p>}
                  {item.typicalSpeakers && (
                    <p className={styles.itemDetail}>
                      <strong>Typical Speakers:</strong> {item.typicalSpeakers.join(', ')}
                    </p>
                  )}
                </div>
                {item.description && <p className={styles.itemDescription}>{item.description}</p>}
              </div>
            )}
          </>
        );

      case 'damageTypes':
        return (
          <>
            <button
              className={styles.itemHeader}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              <div className={styles.itemHeaderContent}>
                <div className={styles.itemTitleRow}>
                  <svg
                    className={`${styles.expandIcon} ${isExpanded ? styles.expandIconOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 10 13 14 9"></polyline>
                  </svg>
                  <h4 className={styles.itemName}>{item.name}</h4>
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className={styles.itemExpandedContent}>
                {item.description && <p className={styles.itemDescription}>{item.description}</p>}
                {item.commonSources && item.commonSources.length > 0 && (
                  <div className={styles.itemDetail}>
                    <strong>Common Sources:</strong> {item.commonSources.join(', ')}
                  </div>
                )}
              </div>
            )}
          </>
        );

      default:
        return (
          <>
            <h4 className={styles.itemName}>{item.name || item.id || 'Unknown'}</h4>
            {item.description && <p className={styles.itemDescription}>{item.description}</p>}
          </>
        );
    }
  };

  return (
    <div className={styles.item}>
      {renderItemContent()}
    </div>
  );
};

export default DataBrowser;

