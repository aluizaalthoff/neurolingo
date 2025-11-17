/**
 * Sentence Exercise Store
 * Manages sentence construction exercises and user progress
 */

import { create } from 'zustand';

export interface Exercise {
  id: string;
  sentence: string;
  correctAnswer: string;
  distractors: string[];
  selectedAnswer?: string;
  isCorrect?: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  wordList?: string[];
  timestamp?: Date;
}

interface SentenceExerciseState {
  // State
  exercises: Exercise[];
  currentExerciseIndex: number;
  score: number;
  totalAttempts: number;
  correctAttempts: number;
  sessionStartTime: Date | null;

  // Actions
  loadExercises: (exercises: Exercise[]) => void;
  selectAnswer: (exerciseId: string, answer: string) => void;
  submitExercise: () => boolean; // Returns true if correct
  nextExercise: () => void;
  previousExercise: () => void;
  resetExercises: () => void;

  // Getters
  getCurrentExercise: () => Exercise | null;
  getProgress: () => { current: number; total: number; percentage: number };
  getScores: () => { correct: number; incorrect: number; accuracy: number };
}

export const useSentenceExerciseStore = create<SentenceExerciseState>((set, get) => ({
  // Initial state
  exercises: [],
  currentExerciseIndex: 0,
  score: 0,
  totalAttempts: 0,
  correctAttempts: 0,
  sessionStartTime: null,

  // Load exercises
  loadExercises: (exercises) => {
    set({
      exercises: exercises.map((ex, idx) => ({
        ...ex,
        id: ex.id || `exercise-${idx}`,
      })),
      currentExerciseIndex: 0,
      score: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      sessionStartTime: new Date(),
    });
  },

  // Select answer for current exercise
  selectAnswer: (exerciseId, answer) => {
    set((state) => ({
      exercises: state.exercises.map((ex) =>
        ex.id === exerciseId ? { ...ex, selectedAnswer: answer } : ex
      ),
    }));
  },

  // Submit current exercise and check answer
  submitExercise: () => {
    const state = get();
    const current = state.getCurrentExercise();

    if (!current || !current.selectedAnswer) {
      return false;
    }

    const isCorrect = current.selectedAnswer.toLowerCase() === current.correctAnswer.toLowerCase();

    set((state) => ({
      exercises: state.exercises.map((ex) =>
        ex.id === current.id ? { ...ex, isCorrect } : ex
      ),
      totalAttempts: state.totalAttempts + 1,
      correctAttempts: state.correctAttempts + (isCorrect ? 1 : 0),
      score: state.score + (isCorrect ? 10 : 0),
    }));

    return isCorrect;
  },

  // Move to next exercise
  nextExercise: () => {
    set((state) => ({
      currentExerciseIndex: Math.min(
        state.currentExerciseIndex + 1,
        state.exercises.length - 1
      ),
    }));
  },

  // Move to previous exercise
  previousExercise: () => {
    set((state) => ({
      currentExerciseIndex: Math.max(state.currentExerciseIndex - 1, 0),
    }));
  },

  // Reset exercises
  resetExercises: () => {
    set({
      exercises: [],
      currentExerciseIndex: 0,
      score: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      sessionStartTime: null,
    });
  },

  // Get current exercise
  getCurrentExercise: () => {
    const state = get();
    return state.exercises[state.currentExerciseIndex] || null;
  },

  // Get progress
  getProgress: () => {
    const state = get();
    const total = state.exercises.length;
    const current = state.currentExerciseIndex + 1;
    const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

    return { current, total, percentage };
  },

  // Get scores
  getScores: () => {
    const state = get();
    const correct = state.correctAttempts;
    const incorrect = state.totalAttempts - state.correctAttempts;
    const accuracy = state.totalAttempts > 0
      ? Math.round((state.correctAttempts / state.totalAttempts) * 100)
      : 0;

    return { correct, incorrect, accuracy };
  },
}));

export default useSentenceExerciseStore;
