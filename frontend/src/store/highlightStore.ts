/**
 * Highlight Store
 * Zustand store for managing word highlights and underlines
 */

import { create } from 'zustand';
import { Word } from '../types';

export interface Highlight {
  id: string;
  wordText: string;
  pageNumber: number;
  charIndex: number;
  color: 'yellow' | 'green' | 'blue' | 'purple';
  createdAt: Date;
  wordState: 'underlined' | 'learning' | 'known';
  wordId?: string; // Reference to word in database

  // Week 4: Notes and Rating
  note?: string; // User's personal note about this word
  knowledgeRating?: number; // 1-5 stars: how well user knows the word
  ratedAt?: Date; // When the rating was last updated
}

interface HighlightState {
  // State
  highlights: Highlight[];
  selectedHighlight: Highlight | null;
  searchQuery: string;
  filterByPage: number | null;
  filterByState: 'underlined' | 'learning' | 'known' | null;

  // Actions - Highlight Management
  addHighlight: (highlight: Highlight) => void;
  removeHighlight: (id: string) => void;
  updateHighlight: (id: string, updates: Partial<Highlight>) => void;
  getHighlightById: (id: string) => Highlight | undefined;
  getHighlightsByPage: (pageNumber: number) => Highlight[];
  getHighlightsByState: (state: 'underlined' | 'learning' | 'known') => Highlight[];

  // Actions - Selection
  selectHighlight: (id: string) => void;
  deselectHighlight: () => void;
  toggleHighlight: (id: string) => void;

  // Actions - Filtering
  setSearchQuery: (query: string) => void;
  setPageFilter: (pageNumber: number | null) => void;
  setStateFilter: (state: 'underlined' | 'learning' | 'known' | null) => void;

  // Actions - Batch Operations
  clearAllHighlights: () => void;
  clearPageHighlights: (pageNumber: number) => void;
  updateHighlightState: (id: string, newState: 'underlined' | 'learning' | 'known') => void;
  setHighlights: (highlights: Highlight[]) => void; // For persistence loading

  // Week 4: Notes and Rating Actions
  updateNote: (id: string, note: string) => void;
  removeNote: (id: string) => void;
  setKnowledgeRating: (id: string, rating: number) => void; // 1-5 stars
  getHighlightsByRating: (minRating: number) => Highlight[];

  // Selectors
  getFilteredHighlights: () => Highlight[];
  getStatistics: () => {
    total: number;
    underlined: number;
    learning: number;
    known: number;
    averageRating: number;
    wordsWithNotes: number;
  };
}

export const useHighlightStore = create<HighlightState>((set, get) => ({
  // Initial state
  highlights: [],
  selectedHighlight: null,
  searchQuery: '',
  filterByPage: null,
  filterByState: null,

  // Add highlight
  addHighlight: (highlight) => {
    set((state) => ({
      highlights: [...state.highlights, highlight],
    }));
  },

  // Remove highlight
  removeHighlight: (id) => {
    set((state) => ({
      highlights: state.highlights.filter(h => h.id !== id),
      selectedHighlight: state.selectedHighlight?.id === id ? null : state.selectedHighlight,
    }));
  },

  // Update highlight
  updateHighlight: (id, updates) => {
    set((state) => ({
      highlights: state.highlights.map(h =>
        h.id === id ? { ...h, ...updates } : h
      ),
      selectedHighlight: state.selectedHighlight?.id === id
        ? { ...state.selectedHighlight, ...updates }
        : state.selectedHighlight,
    }));
  },

  // Get highlight by ID
  getHighlightById: (id) => {
    return get().highlights.find(h => h.id === id);
  },

  // Get highlights by page
  getHighlightsByPage: (pageNumber) => {
    return get().highlights.filter(h => h.pageNumber === pageNumber);
  },

  // Get highlights by state
  getHighlightsByState: (state) => {
    return get().highlights.filter(h => h.wordState === state);
  },

  // Select highlight
  selectHighlight: (id) => {
    const highlight = get().getHighlightById(id);
    if (highlight) {
      set({ selectedHighlight: highlight });
    }
  },

  // Deselect highlight
  deselectHighlight: () => {
    set({ selectedHighlight: null });
  },

  // Toggle highlight selection
  toggleHighlight: (id) => {
    const state = get();
    if (state.selectedHighlight?.id === id) {
      set({ selectedHighlight: null });
    } else {
      state.selectHighlight(id);
    }
  },

  // Set search query
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  // Set page filter
  setPageFilter: (pageNumber) => {
    set({ filterByPage: pageNumber });
  },

  // Set state filter
  setStateFilter: (state) => {
    set({ filterByState: state });
  },

  // Clear all highlights
  clearAllHighlights: () => {
    set({
      highlights: [],
      selectedHighlight: null,
    });
  },

  // Clear page highlights
  clearPageHighlights: (pageNumber) => {
    set((state) => ({
      highlights: state.highlights.filter(h => h.pageNumber !== pageNumber),
      selectedHighlight: state.selectedHighlight?.pageNumber === pageNumber
        ? null
        : state.selectedHighlight,
    }));
  },

  // Update highlight state
  updateHighlightState: (id, newState) => {
    get().updateHighlight(id, { wordState: newState });
  },

  // Set highlights (for persistence loading)
  setHighlights: (highlights) => {
    set({ highlights });
  },

  // Get filtered highlights
  getFilteredHighlights: () => {
    const state = get();
    let filtered = [...state.highlights];

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(h =>
        h.wordText.toLowerCase().includes(query)
      );
    }

    // Filter by page
    if (state.filterByPage !== null) {
      filtered = filtered.filter(h => h.pageNumber === state.filterByPage);
    }

    // Filter by state
    if (state.filterByState) {
      filtered = filtered.filter(h => h.wordState === state.filterByState);
    }

    return filtered;
  },

  // Update note
  updateNote: (id, note) => {
    get().updateHighlight(id, { note });
  },

  // Remove note
  removeNote: (id) => {
    get().updateHighlight(id, { note: undefined });
  },

  // Set knowledge rating (1-5 stars)
  setKnowledgeRating: (id, rating) => {
    if (rating < 1 || rating > 5) {
      console.warn('Rating must be between 1 and 5');
      return;
    }
    get().updateHighlight(id, {
      knowledgeRating: rating,
      ratedAt: new Date(),
    });
  },

  // Get highlights by minimum rating
  getHighlightsByRating: (minRating) => {
    return get().highlights.filter(
      h => h.knowledgeRating && h.knowledgeRating >= minRating
    );
  },

  // Get statistics
  getStatistics: () => {
    const highlights = get().highlights;
    const ratedHighlights = highlights.filter(h => h.knowledgeRating);
    const averageRating = ratedHighlights.length > 0
      ? ratedHighlights.reduce((sum, h) => sum + (h.knowledgeRating || 0), 0) / ratedHighlights.length
      : 0;

    return {
      total: highlights.length,
      underlined: highlights.filter(h => h.wordState === 'underlined').length,
      learning: highlights.filter(h => h.wordState === 'learning').length,
      known: highlights.filter(h => h.wordState === 'known').length,
      averageRating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
      wordsWithNotes: highlights.filter(h => h.note && h.note.trim().length > 0).length,
    };
  },
}));

export default useHighlightStore;
