/**
 * @fileoverview Global navigation component with data browser dropdown
 */

"use client";

import { useState, useRef, useEffect } from 'react';
import { useModal } from '../../../context/ModalContext.js';
import Modal from '../Modal/index.js';
import DataBrowser from '../../data/DataBrowser/index.js';
import styles from './Navigation.module.css';

const Navigation = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { activeModal, openModal, closeModal } = useModal();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const dataCategories = [
    { id: 'races', label: 'Races', icon: '👤' },
    { id: 'classes', label: 'Classes', icon: '⚔️' },
    { id: 'spells', label: 'Spells', icon: '✨' },
    { id: 'equipment', label: 'Equipment', icon: '🎒' },
    { id: 'skills', label: 'Skills', icon: '🎯' },
    { id: 'languages', label: 'Languages', icon: '💬' },
    { id: 'damageTypes', label: 'Damage Types', icon: '💥' },
  ];

  const handleCategoryClick = (categoryId) => {
    setIsDropdownOpen(false);
    openModal(categoryId);
  };

  const getCategoryLabel = (categoryId) => {
    const category = dataCategories.find(cat => cat.id === categoryId);
    return category ? category.label : '';
  };

  return (
    <>
      <nav className={styles.navigation}>
        <div className={styles.container} ref={dropdownRef}>
          <button
            className={styles.dropdownButton}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            <span className={styles.buttonText}>Browse Data</span>
            <svg
              className={`${styles.chevron} ${isDropdownOpen ? styles.chevronOpen : ''}`}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 8 10 12 14 8"></polyline>
            </svg>
          </button>

          {isDropdownOpen && (
            <div className={styles.dropdown} role="menu">
              {dataCategories.map((category) => (
                <button
                  key={category.id}
                  className={styles.dropdownItem}
                  onClick={() => handleCategoryClick(category.id)}
                  role="menuitem"
                >
                  <span className={styles.categoryIcon}>{category.icon}</span>
                  <span className={styles.categoryLabel}>{category.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Modals for each category */}
      {activeModal && (
        <Modal
          isOpen={true}
          onClose={closeModal}
          title={getCategoryLabel(activeModal)}
        >
          <DataBrowser category={activeModal} />
        </Modal>
      )}
    </>
  );
};

export default Navigation;

