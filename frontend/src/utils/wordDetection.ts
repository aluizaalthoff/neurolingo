/**
 * Word Detection Utilities
 * Functions for detecting, analyzing, and managing words in text
 */

/**
 * Word statistics
 */
export interface WordStats {
  text: string;
  frequency: number;
  length: number;
  isCommon: boolean;
  wordType?: 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'other';
}

/**
 * Common English words (first 1000 most common)
 * Can be extended or replaced with actual word list
 */
const commonWords = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
]);

/**
 * Extract words from text
 */
export function extractWords(text: string): string[] {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map(word => word.replace(/[^\w'-]/g, ''))
    .filter(word => word.length > 0);
}

/**
 * Get word frequency map
 */
export function getWordFrequency(text: string): Map<string, number> {
  const words = extractWords(text);
  const frequency = new Map<string, number>();

  words.forEach(word => {
    frequency.set(word, (frequency.get(word) || 0) + 1);
  });

  return frequency;
}

/**
 * Check if word is common
 */
export function isCommonWord(word: string): boolean {
  return commonWords.has(word.toLowerCase());
}

/**
 * Get word statistics
 */
export function getWordStats(text: string): WordStats[] {
  const frequency = getWordFrequency(text);
  const stats: WordStats[] = [];

  frequency.forEach((count, word) => {
    stats.push({
      text: word,
      frequency: count,
      length: word.length,
      isCommon: isCommonWord(word),
    });
  });

  // Sort by frequency (descending)
  return stats.sort((a, b) => b.frequency - a.frequency);
}

/**
 * Get learning priority words (uncommon, reasonable length)
 */
export function getPriorityWords(text: string, minLength: number = 3, maxLength: number = 15): WordStats[] {
  const stats = getWordStats(text);

  return stats.filter(word =>
    !word.isCommon &&
    word.length >= minLength &&
    word.length <= maxLength
  );
}

/**
 * Highlight words in text
 */
export function highlightWords(text: string, wordsToHighlight: Set<string>): string {
  const words = text.split(/(\s+)/);

  return words.map(word => {
    if (/^\s+$/.test(word)) {
      return word;
    }

    const cleanWord = word.toLowerCase().replace(/[^\w'-]/g, '');
    if (wordsToHighlight.has(cleanWord)) {
      return `**${word}**`;
    }

    return word;
  }).join('');
}

/**
 * Get words around a target word
 */
export function getContextWords(
  text: string,
  targetWord: string,
  contextSize: number = 5
): string {
  const words = extractWords(text);
  const targetIndex = words.findIndex(w => w === targetWord.toLowerCase());

  if (targetIndex === -1) {
    return '';
  }

  const startIndex = Math.max(0, targetIndex - contextSize);
  const endIndex = Math.min(words.length, targetIndex + contextSize + 1);

  return words.slice(startIndex, endIndex).join(' ');
}

/**
 * Find all occurrences of a word
 */
export interface WordOccurrence {
  index: number;
  position: number;
  context: string;
}

export function findWordOccurrences(
  text: string,
  searchWord: string,
  contextSize: number = 5
): WordOccurrence[] {
  const words = extractWords(text);
  const searchTerm = searchWord.toLowerCase();
  const occurrences: WordOccurrence[] = [];

  words.forEach((word, index) => {
    if (word === searchTerm) {
      const startIndex = Math.max(0, index - contextSize);
      const endIndex = Math.min(words.length, index + contextSize + 1);

      occurrences.push({
        index,
        position: index,
        context: words.slice(startIndex, endIndex).join(' '),
      });
    }
  });

  return occurrences;
}

/**
 * Estimate reading difficulty (Flesch-Kincaid Grade Level)
 */
export function estimateDifficulty(text: string): number {
  const words = extractWords(text);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;

  if (words.length === 0 || sentences === 0) return 0;

  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0);

  // Flesch-Kincaid Grade Level formula
  const grade = (0.39 * words.length / sentences) + (11.8 * syllables / words.length) - 15.59;

  return Math.max(0, Math.round(grade * 10) / 10);
}

/**
 * Estimate syllables in a word (simple approximation)
 */
export function countSyllables(word: string): number {
  const vowels = 'aeiouy';
  let count = 0;
  let previousWasVowel = false;

  word = word.toLowerCase();

  for (let i = 0; i < word.length; i++) {
    const isVowel = vowels.includes(word[i]);

    if (isVowel && !previousWasVowel) {
      count++;
    }

    previousWasVowel = isVowel;
  }

  // Adjust for silent e
  if (word.endsWith('e')) {
    count--;
  }

  // Minimum 1 syllable
  return Math.max(1, count);
}

/**
 * Categorize words by difficulty
 */
export enum Difficulty {
  EASY = 1,
  MEDIUM = 2,
  HARD = 3,
  VERY_HARD = 4,
  EXTREME = 5,
}

export function calculateDifficulty(word: string, frequency: number): Difficulty {
  const length = word.length;
  const isCommon = isCommonWord(word);

  if (isCommon && frequency > 5 && length < 6) {
    return Difficulty.EASY;
  } else if (frequency > 3 && length < 8) {
    return Difficulty.MEDIUM;
  } else if (frequency > 1 && length < 10) {
    return Difficulty.HARD;
  } else if (length < 12) {
    return Difficulty.VERY_HARD;
  } else {
    return Difficulty.EXTREME;
  }
}

/**
 * Create a word learning list
 */
export interface WordLearningList {
  word: string;
  difficulty: Difficulty;
  frequency: number;
  syllables: number;
}

export function createLearningList(text: string, limit: number = 20): WordLearningList[] {
  const stats = getPriorityWords(text);

  return stats
    .slice(0, limit)
    .map(word => ({
      word: word.text,
      difficulty: calculateDifficulty(word.text, word.frequency),
      frequency: word.frequency,
      syllables: countSyllables(word.text),
    }));
}

/**
 * Group words by difficulty
 */
export function groupByDifficulty(text: string): Map<Difficulty, string[]> {
  const words = extractWords(text);
  const grouped = new Map<Difficulty, string[]>();

  // Initialize groups
  Object.values(Difficulty).forEach(difficulty => {
    if (typeof difficulty === 'number') {
      grouped.set(difficulty, []);
    }
  });

  words.forEach(word => {
    if (!isCommonWord(word)) {
      const difficulty = calculateDifficulty(word, 1);
      const group = grouped.get(difficulty) || [];
      if (!group.includes(word)) {
        group.push(word);
      }
      grouped.set(difficulty, group);
    }
  });

  return grouped;
}
