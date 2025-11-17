/**
 * Global Type Definitions
 * Shared types across the application
 */

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  language: string;
  nativeLanguage: string;
  subscription: SubscriptionInfo;
  preferences: UserPreferences;
}

export interface UserPreferences {
  notificationsEnabled: boolean;
  theme: 'light' | 'dark';
  fontSize: 'small' | 'base' | 'large';
  autoPlay: boolean;
}

export interface SubscriptionInfo {
  status: 'free' | 'premium' | 'trial';
  startDate: Date;
  endDate?: Date;
  features: string[];
}

// Document Types
export interface Document {
  id: string;
  userId: string;
  title: string;
  content: string;
  language: string;
  uploadedAt: Date;
  fileUrl: string;
  stats: DocumentStats;
}

export interface DocumentStats {
  wordsExtracted: number;
  wordsLearned: number;
  lastAccessedAt: Date;
  totalReadTime: number; // in minutes
}

// Word Types
export interface Word {
  id: string;
  userId: string;
  documentId: string;
  word: string;
  definition: string;
  context: string;
  state: WordState;
  createdAt: Date;
  lastReviewedAt?: Date;
  reviewCount: number;
  difficulty: number; // 1-5
  notes?: string;
}

export type WordState = 'underlined' | 'learning' | 'known' | 'review';

export interface WordWithContext extends Word {
  sentenceIndex: number;
  characterIndex: number;
  wordIndex: number;
}

// Exercise Types
export interface Exercise {
  id: string;
  userId: string;
  wordId: string;
  type: ExerciseType;
  prompt: string;
  userResponse: string;
  aiEvaluation?: ExerciseEvaluation;
  status: ExerciseStatus;
  createdAt: Date;
  completedAt?: Date;
}

export type ExerciseType = 'sentence_construction' | 'translation' | 'synonym_replacement';
export type ExerciseStatus = 'pending' | 'completed' | 'failed';

export interface ExerciseEvaluation {
  score: number; // 0-100
  feedback: string;
  corrections?: string;
  suggestions: string[];
  timestamp: Date;
}

// Spaced Repetition Types
export interface SpacedRepetition {
  id: string;
  userId: string;
  wordId: string;
  interval: number; // days
  easeFactor: number; // SM-2 algorithm
  nextReviewDate: Date;
  reviewCount: number;
  quality: number; // 0-5
  lastReviewDate: Date;
}

export interface SM2Result {
  nextReviewDate: Date;
  interval: number;
  easeFactor: number;
  reviewCount: number;
}

// Note Types
export interface Note {
  id: string;
  userId: string;
  wordId: string;
  documentId: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  timestamp: Date;
}

export interface ApiError {
  code: string;
  message: string;
  details?: string;
}

// PDF Types
export interface PDFDocument {
  id: string;
  path: string;
  title: string;
  pageCount: number;
  content: string;
}

export interface PDFPage {
  pageNumber: number;
  content: string;
  words: PDFWord[];
}

export interface PDFWord {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  pageNumber: number;
}

// Highlight Types
export interface Highlight {
  id: string;
  wordId: string;
  documentId: string;
  pageNumber: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
  createdAt: Date;
}

// Learning Stats Types
export interface LearningStats {
  totalWordsLearned: number;
  totalWordsUnderlined: number;
  currentStreak: number;
  longestStreak: number;
  currentLevel: number;
  nextMilestone: number;
  exercisesCompleted: number;
  exerciseSuccessRate: number; // percentage
  averageScore: number; // 0-100
  timeSpentLearning: number; // minutes
}

export interface DailyStats {
  date: Date;
  wordsLearned: number;
  exercisesCompleted: number;
  timeSpent: number; // minutes
  accuracy: number; // percentage
}

// Navigation Types
export interface NavigationParams {
  PDFViewer: {
    documentId: string;
    documentTitle: string;
  };
  ExerciseScreen: {
    wordId: string;
    exerciseType: ExerciseType;
  };
  WordDetail: {
    wordId: string;
  };
}

// Filter and Search Types
export interface DocumentFilter {
  language?: string;
  sortBy?: 'recent' | 'progress' | 'alphabetical';
  searchQuery?: string;
}

export interface WordFilter {
  state?: WordState;
  language?: string;
  difficulty?: number;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// Auth Types
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// Cloud Function Request/Response Types
export interface GenerateExplanationRequest {
  word: string;
  context: string;
  language: string;
  nativeLanguage: string;
}

export interface GenerateExplanationResponse {
  word: string;
  definition: string;
  examples: string[];
  pronunciation: string;
  wordType: string;
  difficulty: number;
  synonyms: string[];
  relatedWords: string[];
}

export interface EvaluateExerciseRequest {
  exerciseType: ExerciseType;
  word: string;
  prompt: string;
  userResponse: string;
  nativeLanguage: string;
  targetLanguage: string;
}

export interface EvaluateExerciseResponse {
  score: number;
  isCorrect: boolean;
  feedback: string;
  corrections?: string;
  suggestions: string[];
  explanation: string;
}

export interface ScheduleRepetitionRequest {
  wordId: string;
  userId: string;
  quality: number; // 0-5
  previousInterval: number;
  previousEaseFactor: number;
}

export interface ScheduleRepetitionResponse extends SM2Result {}

// Utility Types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface CacheEntry<T> {
  data: T;
  timestamp: Date;
  ttl: number; // milliseconds
}
