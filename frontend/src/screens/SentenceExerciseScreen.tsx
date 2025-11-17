/**
 * Sentence Exercise Screen
 * Interactive sentence construction practice with feedback
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Dimensions,
} from 'react-native';
import { theme } from '../theme';
import { WordBank, ExerciseResults, Button } from '../components';
import useSentenceExerciseStore, { Exercise } from '../store/sentenceExerciseStore';
import { generateSentenceExercises, createWordBank } from '../services/exerciseService';

interface SentenceExerciseScreenProps {
  word?: string;
  words?: string[];
  difficulty?: 'all' | 'easy' | 'medium' | 'hard';
  onComplete?: (score: number, accuracy: number) => void;
  onClose?: () => void;
}

const SentenceExerciseScreen: React.FC<SentenceExerciseScreenProps> = ({
  word,
  words = word ? [word] : [],
  difficulty = 'all',
  onComplete,
  onClose,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [wordBank, setWordBank] = useState<string[]>([]);

  // Store
  const {
    exercises,
    currentExerciseIndex,
    loadExercises,
    selectAnswer,
    submitExercise,
    nextExercise,
    previousExercise,
    resetExercises,
    getCurrentExercise,
    getProgress,
    getScores,
  } = useSentenceExerciseStore();

  const styles = useStyles();

  // Load exercises on mount
  useEffect(() => {
    if (exercises.length === 0) {
      loadInitialExercises();
    }
  }, []);

  // Update word bank when current exercise changes
  useEffect(() => {
    const current = getCurrentExercise();
    if (current) {
      const bank = createWordBank(current.correctAnswer, current.distractors);
      setWordBank(bank);
    }
  }, [currentExerciseIndex, exercises]);

  const loadInitialExercises = async () => {
    try {
      setLoading(true);
      setError(null);

      if (words.length === 0) {
        setError('No words provided');
        return;
      }

      const generated = await generateSentenceExercises(words, difficulty, 5);
      loadExercises(generated);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load exercises';
      setError(message);
      Alert.alert('Error', message, [
        { text: 'Retry', onPress: loadInitialExercises },
        { text: 'Close', onPress: onClose },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectWord = (word: string) => {
    const current = getCurrentExercise();
    if (current && !showResults) {
      selectAnswer(current.id, word);
    }
  };

  const handleSubmit = () => {
    const current = getCurrentExercise();
    if (!current) return;

    if (!current.selectedAnswer) {
      Alert.alert('Please select a word', 'Choose one of the words to continue');
      return;
    }

    const isCorrect = submitExercise();
    setShowResults(true);
  };

  const handleNext = () => {
    const progress = getProgress();

    if (progress.current >= progress.total) {
      // Exercise set complete
      handleComplete();
    } else {
      setShowResults(false);
      nextExercise();
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setShowResults(false);
      previousExercise();
    }
  };

  const handleComplete = () => {
    const scores = getScores();
    onComplete?.(exercises.length * 10 - (exercises.length - scores.correct) * 10, scores.accuracy);
    Alert.alert(
      'Exercises Complete!',
      `Score: ${scores.accuracy}% accuracy\n${scores.correct}/${exercises.length} correct`,
      [{ text: 'Done', onPress: onClose }]
    );
  };

  const handleReset = () => {
    resetExercises();
    setShowResults(false);
    loadInitialExercises();
  };

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary[500]} />
          <Text style={styles.loadingText}>Generating exercises...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Could not load exercises</Text>
          <Text style={styles.errorMessage}>{error}</Text>
          <Button
            title="Retry"
            variant="primary"
            onPress={handleReset}
            style={styles.errorButton}
          />
          {onClose && (
            <Button
              title="Close"
              variant="secondary"
              onPress={onClose}
              style={styles.errorButton}
            />
          )}
        </View>
      </SafeAreaView>
    );
  }

  const current = getCurrentExercise();
  const progress = getProgress();
  const scores = getScores();

  if (!current || exercises.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No exercises available</Text>
          <Button title="Close" variant="primary" onPress={onClose} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Sentence Practice</Text>
          <Text style={styles.headerSubtitle}>
            {progress.current} of {progress.total}
          </Text>
        </View>
        <View style={styles.headerStats}>
          <Text style={styles.statLabel}>Accuracy</Text>
          <Text style={styles.statValue}>{scores.accuracy}%</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress.percentage}%` }]} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {/* Sentence */}
        <View style={styles.sentenceContainer}>
          <Text style={styles.sentenceLabel}>Complete the sentence:</Text>
          <View style={styles.sentenceBox}>
            <Text style={styles.sentence}>
              {current.sentence.replace('_____', ' _____ ')}
            </Text>
          </View>
        </View>

        {/* Difficulty Badge */}
        <View style={styles.difficultyContainer}>
          <Text
            style={[
              styles.difficultyBadge,
              current.difficulty === 'easy' && styles.difficultyEasy,
              current.difficulty === 'medium' && styles.difficultyMedium,
              current.difficulty === 'hard' && styles.difficultyHard,
            ]}
          >
            {current.difficulty.toUpperCase()}
          </Text>
        </View>

        {/* Instructions or Results */}
        {!showResults ? (
          <>
            <Text style={styles.instructionText}>Select the correct word:</Text>

            {/* Word Bank */}
            <WordBank
              words={wordBank}
              onSelectWord={handleSelectWord}
              selectedWord={current.selectedAnswer}
              disabled={false}
              layout="grid"
            />

            {/* Submit Button */}
            <Button
              title={current.selectedAnswer ? 'Check Answer' : 'Select a word first'}
              variant={current.selectedAnswer ? 'primary' : 'secondary'}
              onPress={handleSubmit}
              disabled={!current.selectedAnswer}
              style={styles.submitButton}
            />
          </>
        ) : (
          <ExerciseResults
            isCorrect={current.isCorrect || false}
            userAnswer={current.selectedAnswer || ''}
            correctAnswer={current.correctAnswer}
            sentence={current.sentence}
            pointsEarned={current.isCorrect ? 10 : 0}
            onNext={handleNext}
            onBack={currentExerciseIndex > 0 ? handlePrevious : undefined}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const useStyles = () => {
  const screenHeight = Dimensions.get('window').height;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.neutral[0],
    },

    // Header
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.neutral[200],
      backgroundColor: theme.colors.neutral[50],
    },

    headerTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '700',
      color: theme.colors.primary[500],
      marginBottom: theme.spacing[1],
    },

    headerSubtitle: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
    },

    headerStats: {
      alignItems: 'center',
      backgroundColor: theme.colors.primary[50],
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      borderRadius: theme.borders.radius.md,
      borderWidth: 1,
      borderColor: theme.colors.primary[200],
    },

    statLabel: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: '600',
      color: theme.colors.neutral[700],
      textTransform: 'uppercase',
    },

    statValue: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '700',
      color: theme.colors.primary[500],
      marginTop: 2,
    },

    // Progress Bar
    progressContainer: {
      height: 4,
      backgroundColor: theme.colors.neutral[200],
      overflow: 'hidden',
    },

    progressBar: {
      height: '100%',
      backgroundColor: theme.colors.primary[500],
    },

    // Scroll View
    scrollView: {
      flex: 1,
    },

    scrollContent: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[4],
    },

    // Sentence Container
    sentenceContainer: {
      marginBottom: theme.spacing[4],
    },

    sentenceLabel: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '700',
      color: theme.colors.primary[500],
      marginBottom: theme.spacing[2],
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    sentenceBox: {
      backgroundColor: theme.colors.primary[50],
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary[300],
      padding: theme.spacing[4],
      borderRadius: theme.borders.radius.md,
      borderWidth: 1,
      borderColor: theme.colors.primary[200],
    },

    sentence: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '500',
      color: theme.colors.neutral[800],
      lineHeight: 28,
    },

    // Difficulty Badge
    difficultyContainer: {
      marginBottom: theme.spacing[4],
      alignItems: 'flex-start',
    },

    difficultyBadge: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: '700',
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[1],
      borderRadius: theme.borders.radius.full,
      overflow: 'hidden',
      color: '#FFFFFF',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    difficultyEasy: {
      backgroundColor: '#4CAF50',
    },

    difficultyMedium: {
      backgroundColor: '#FF9800',
    },

    difficultyHard: {
      backgroundColor: '#F44336',
    },

    // Instructions
    instructionText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[700],
      marginBottom: theme.spacing[3],
      fontWeight: '500',
    },

    // Submit Button
    submitButton: {
      marginTop: theme.spacing[4],
      marginBottom: theme.spacing[4],
    },

    // Loading State
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing[3],
    },

    loadingText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
    },

    // Error State
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing[4],
      gap: theme.spacing[3],
    },

    errorTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '700',
      color: theme.colors.semantic.error[500],
      textAlign: 'center',
    },

    errorMessage: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
      textAlign: 'center',
    },

    errorButton: {
      marginTop: theme.spacing[2],
    },

    // Empty State
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing[3],
    },

    emptyText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
    },
  });
};

export default SentenceExerciseScreen;
