/**
 * @fileoverview Modal context for managing global modal state
 */

"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const ModalContext = createContext();

/**
 * Modal provider component
 */
export const ModalProvider = ({ children }) => {
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModal]);

  /**
   * Open a modal with optional data
   * @param {string} modalType - The type of modal to open
   * @param {*} data - Optional data to pass to the modal
   */
  const openModal = (modalType, data = null) => {
    setActiveModal(modalType);
    setModalData(data);
  };

  /**
   * Close the currently active modal
   */
  const closeModal = () => {
    setActiveModal(null);
    setModalData(null);
  };

  const value = {
    activeModal,
    modalData,
    openModal,
    closeModal,
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

/**
 * Hook to use modal context
 * @returns {Object} Modal context value
 */
export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

