/**
 * Persistence Hook
 * Syncs Zustand store with AsyncStorage
 * Automatically saves highlights when they change
 * Automatically loads highlights on app start
 */

import { useEffect, useRef } from 'react';
import useHighlightStore from '../store/highlightStore';
import * as persistenceService from '../services/persistenceService';

/**
 * Hook to sync Zustand store with AsyncStorage
 * Call this once in your app root or main screen
 */
export const usePersistence = () => {
  const highlights = useHighlightStore((state) => state.highlights);
  const setHighlights = useHighlightStore((state) => state.setHighlights);
  const isLoadedRef = useRef(false);

  // Load highlights on mount
  useEffect(() => {
    if (isLoadedRef.current) return;

    const loadHighlights = async () => {
      try {
        const stored = await persistenceService.loadHighlights();
        if (stored.length > 0) {
          setHighlights(stored);
        }
      } catch (error) {
        console.error('Failed to load highlights from storage:', error);
      }
    };

    loadHighlights();
    isLoadedRef.current = true;
  }, [setHighlights]);

  // Save highlights whenever they change
  useEffect(() => {
    if (!isLoadedRef.current) return;

    const saveHighlights = async () => {
      try {
        await persistenceService.saveHighlights(highlights);
      } catch (error) {
        console.error('Failed to save highlights:', error);
      }
    };

    // Debounce saves to avoid too frequent writes
    const timer = setTimeout(saveHighlights, 500);
    return () => clearTimeout(timer);
  }, [highlights]);
};

/**
 * Hook to get storage statistics
 */
export const useStorageStatistics = () => {
  const stats = useHighlightStore((state) => state.getStatistics());
  return stats;
};

export default usePersistence;
