/**
 * Persistence Service
 * Handles local storage and syncing of highlights, notes, and ratings
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Highlight } from '../store/highlightStore';

const STORAGE_KEYS = {
  HIGHLIGHTS: '@neurolingo_highlights',
  SYNC_STATUS: '@neurolingo_sync_status',
  LAST_SYNC: '@neurolingo_last_sync',
};

interface SyncStatus {
  isSyncing: boolean;
  lastSyncTime: number;
  failureCount: number;
  lastError?: string;
}

/**
 * Save highlights to local storage
 */
export const saveHighlights = async (highlights: Highlight[]): Promise<void> => {
  try {
    const serialized = JSON.stringify(highlights.map(h => ({
      ...h,
      // Convert Date objects to ISO strings for JSON
      createdAt: h.createdAt instanceof Date ? h.createdAt.toISOString() : h.createdAt,
      ratedAt: h.ratedAt instanceof Date ? h.ratedAt.toISOString() : h.ratedAt,
    })));

    await AsyncStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, serialized);
    updateSyncStatus({ lastSyncTime: Date.now(), isSyncing: false });
  } catch (error) {
    console.error('Failed to save highlights:', error);
    throw new Error('Could not save highlights locally');
  }
};

/**
 * Load highlights from local storage
 */
export const loadHighlights = async (): Promise<Highlight[]> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.HIGHLIGHTS);
    if (!stored) return [];

    const parsed = JSON.parse(stored);

    // Convert ISO strings back to Date objects
    return parsed.map((h: any) => ({
      ...h,
      createdAt: h.createdAt ? new Date(h.createdAt) : new Date(),
      ratedAt: h.ratedAt ? new Date(h.ratedAt) : undefined,
    }));
  } catch (error) {
    console.error('Failed to load highlights:', error);
    return [];
  }
};

/**
 * Save a single highlight
 */
export const saveHighlight = async (highlight: Highlight): Promise<void> => {
  try {
    const existing = await loadHighlights();
    const updated = existing.filter(h => h.id !== highlight.id);
    updated.push(highlight);
    await saveHighlights(updated);
  } catch (error) {
    console.error('Failed to save single highlight:', error);
    throw error;
  }
};

/**
 * Delete a highlight
 */
export const deleteHighlight = async (id: string): Promise<void> => {
  try {
    const existing = await loadHighlights();
    const filtered = existing.filter(h => h.id !== id);
    await saveHighlights(filtered);
  } catch (error) {
    console.error('Failed to delete highlight:', error);
    throw error;
  }
};

/**
 * Clear all highlights
 */
export const clearAllHighlights = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, '[]');
    updateSyncStatus({ lastSyncTime: Date.now(), isSyncing: false });
  } catch (error) {
    console.error('Failed to clear highlights:', error);
    throw error;
  }
};

/**
 * Get sync status
 */
export const getSyncStatus = async (): Promise<SyncStatus> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SYNC_STATUS);
    if (!stored) {
      return {
        isSyncing: false,
        lastSyncTime: 0,
        failureCount: 0,
      };
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to get sync status:', error);
    return {
      isSyncing: false,
      lastSyncTime: 0,
      failureCount: 0,
      lastError: 'Failed to check sync status',
    };
  }
};

/**
 * Update sync status
 */
export const updateSyncStatus = async (
  updates: Partial<SyncStatus>
): Promise<void> => {
  try {
    const current = await getSyncStatus();
    const updated = {
      ...current,
      ...updates,
    };
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_STATUS, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to update sync status:', error);
  }
};

/**
 * Export highlights for backup
 */
export const exportHighlights = async (): Promise<string> => {
  try {
    const highlights = await loadHighlights();
    const stats = {
      totalWords: highlights.length,
      wordsWithNotes: highlights.filter(h => h.note).length,
      averageRating: calculateAverageRating(highlights),
      exportDate: new Date().toISOString(),
    };

    return JSON.stringify(
      { highlights, stats },
      null,
      2
    );
  } catch (error) {
    console.error('Failed to export highlights:', error);
    throw new Error('Could not export highlights');
  }
};

/**
 * Import highlights from backup
 */
export const importHighlights = async (jsonData: string): Promise<Highlight[]> => {
  try {
    const parsed = JSON.parse(jsonData);
    const highlights = parsed.highlights || parsed;

    if (!Array.isArray(highlights)) {
      throw new Error('Invalid highlights format');
    }

    // Validate highlights structure
    const validated = highlights.filter(h =>
      h.id && h.wordText && typeof h.pageNumber === 'number'
    );

    await saveHighlights(validated);
    return validated;
  } catch (error) {
    console.error('Failed to import highlights:', error);
    throw new Error('Could not import highlights - invalid format');
  }
};

/**
 * Get statistics from local data
 */
export const getStorageStatistics = async () => {
  try {
    const highlights = await loadHighlights();
    const ratedHighlights = highlights.filter(h => h.knowledgeRating);

    return {
      totalWords: highlights.length,
      underlined: highlights.filter(h => h.wordState === 'underlined').length,
      learning: highlights.filter(h => h.wordState === 'learning').length,
      known: highlights.filter(h => h.wordState === 'known').length,
      withNotes: highlights.filter(h => h.note && h.note.trim().length > 0).length,
      averageRating: ratedHighlights.length > 0
        ? Math.round(
            (ratedHighlights.reduce((sum, h) => sum + (h.knowledgeRating || 0), 0) /
              ratedHighlights.length) * 10
          ) / 10
        : 0,
      lastUpdated: highlights.length > 0
        ? Math.max(...highlights.map(h =>
            h.ratedAt ? new Date(h.ratedAt).getTime() : new Date(h.createdAt).getTime()
          ))
        : 0,
    };
  } catch (error) {
    console.error('Failed to get storage statistics:', error);
    return {
      totalWords: 0,
      underlined: 0,
      learning: 0,
      known: 0,
      withNotes: 0,
      averageRating: 0,
      lastUpdated: 0,
    };
  }
};

/**
 * Helper: Calculate average rating
 */
const calculateAverageRating = (highlights: Highlight[]): number => {
  const ratedHighlights = highlights.filter(h => h.knowledgeRating);
  if (ratedHighlights.length === 0) return 0;

  const sum = ratedHighlights.reduce((acc, h) => acc + (h.knowledgeRating || 0), 0);
  return Math.round((sum / ratedHighlights.length) * 10) / 10;
};

/**
 * Clear specific storage key (for debugging)
 */
export const clearStorage = async (key: keyof typeof STORAGE_KEYS): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS[key]);
  } catch (error) {
    console.error(`Failed to clear ${key}:`, error);
  }
};

/**
 * Get all storage keys and their sizes
 */
export const getStorageInfo = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const neurolingoKeys = keys.filter(k => k.startsWith('@neurolingo'));

    const info = await Promise.all(
      neurolingoKeys.map(async (key) => {
        const data = await AsyncStorage.getItem(key);
        return {
          key,
          sizeBytes: data ? data.length : 0,
        };
      })
    );

    const totalBytes = info.reduce((sum, item) => sum + item.sizeBytes, 0);

    return {
      keys: info,
      totalBytes,
      totalKB: Math.round(totalBytes / 1024 * 100) / 100,
    };
  } catch (error) {
    console.error('Failed to get storage info:', error);
    return {
      keys: [],
      totalBytes: 0,
      totalKB: 0,
    };
  }
};

export default {
  saveHighlights,
  loadHighlights,
  saveHighlight,
  deleteHighlight,
  clearAllHighlights,
  getSyncStatus,
  updateSyncStatus,
  exportHighlights,
  importHighlights,
  getStorageStatistics,
  clearStorage,
  getStorageInfo,
};
