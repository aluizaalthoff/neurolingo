/**
 * Exercise Service
 * Generates sentence construction exercises using Claude API
 */

import { Exercise } from '../store/sentenceExerciseStore';
import { getClaudeResponse } from './claudeService';

/**
 * Generate sentence construction exercises for given words
 */
export const generateSentenceExercises = async (
  words: string[],
  difficulty: 'all' | 'easy' | 'medium' | 'hard' = 'all',
  count: number = 5
): Promise<Exercise[]> => {
  if (words.length === 0) {
    throw new Error('No words provided for exercise generation');
  }

  const wordList = words.slice(0, 5).join(', '); // Max 5 words
  const difficultyNote =
    difficulty === 'all'
      ? 'Vary the difficulty (easy, medium, hard)'
      : `All exercises should be ${difficulty} difficulty`;

  const prompt = `You are an English language learning assistant creating interactive sentence construction exercises.

Generate ${count} sentence construction exercises for these words: ${wordList}

${difficultyNote}

For each exercise:
1. Create a realistic, natural English sentence with exactly one blank (_____)
2. The blank should be filled with one of the target words (the correct answer)
3. Provide exactly 3 plausible distractor words that are similar in meaning or part of speech but incorrect
4. Rate the difficulty level

Requirements:
- Each sentence must be grammatically correct when filled with the correct answer
- Distractors must be plausible alternatives that a learner might consider
- Sentences should use the word in its most common form
- Vary sentence structure and context
- Make sentences realistic and contextual

Return ONLY a valid JSON array (no markdown, no explanation) with this exact structure:
[
  {
    "sentence": "The _____ of the building was damaged in the storm.",
    "correctAnswer": "roof",
    "distractors": ["wall", "foundation", "window"],
    "difficulty": "easy"
  }
]

Generate the exercises now:`;

  try {
    const response = await getClaudeResponse(prompt);

    // Parse the response - it should be a JSON array
    let parsed;
    try {
      // Try to extract JSON from response
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No JSON array found in response');
      }
      parsed = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('Failed to parse Claude response:', response);
      throw new Error('Invalid exercise format from Claude');
    }

    // Validate and transform response
    if (!Array.isArray(parsed)) {
      throw new Error('Response is not an array');
    }

    const exercises: Exercise[] = parsed.map((ex, idx) => {
      // Validate required fields
      if (
        !ex.sentence ||
        !ex.correctAnswer ||
        !Array.isArray(ex.distractors) ||
        ex.distractors.length !== 3
      ) {
        throw new Error(`Invalid exercise format at index ${idx}`);
      }

      return {
        id: `exercise-${Date.now()}-${idx}`,
        sentence: ex.sentence,
        correctAnswer: ex.correctAnswer.trim(),
        distractors: ex.distractors.map((d: string) => d.trim()),
        difficulty: ex.difficulty || 'medium',
        wordList: words,
        timestamp: new Date(),
      };
    });

    if (exercises.length === 0) {
      throw new Error('No exercises generated');
    }

    return exercises;
  } catch (error) {
    console.error('Exercise generation error:', error);
    throw new Error(
      `Failed to generate exercises: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
};

/**
 * Shuffle array helper
 */
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Create word bank by shuffling correct answer with distractors
 */
export const createWordBank = (correctAnswer: string, distractors: string[]): string[] => {
  const allWords = [correctAnswer, ...distractors];
  return shuffleArray(allWords);
};

/**
 * Validate exercise answer
 */
export const validateAnswer = (userAnswer: string, correctAnswer: string): boolean => {
  return userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim();
};

/**
 * Get exercise difficulty color
 */
export const getDifficultyColor = (difficulty: 'easy' | 'medium' | 'hard'): string => {
  switch (difficulty) {
    case 'easy':
      return '#4CAF50'; // Green
    case 'medium':
      return '#FF9800'; // Orange
    case 'hard':
      return '#F44336'; // Red
    default:
      return '#757575'; // Gray
  }
};

export default {
  generateSentenceExercises,
  createWordBank,
  validateAnswer,
  getDifficultyColor,
};
