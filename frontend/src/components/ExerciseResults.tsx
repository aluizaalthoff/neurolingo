/**
 * Exercise Results Component
 * Displays correct/incorrect feedback for a single exercise
 */

import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../theme';

export interface ExerciseResultsProps {
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  sentence: string;
  pointsEarned: number;
  onNext: () => void;
  onBack?: () => void;
}

const ExerciseResults: React.FC<ExerciseResultsProps> = ({
  isCorrect,
  userAnswer,
  correctAnswer,
  sentence,
  pointsEarned,
  onNext,
  onBack,
}) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      {/* Result Header */}
      <View style={[styles.header, isCorrect ? styles.headerSuccess : styles.headerError]}>
        <Text style={styles.icon}>{isCorrect ? '✓' : '✗'}</Text>
        <Text style={styles.resultText}>
          {isCorrect ? 'Correct!' : 'Not quite'}
        </Text>
      </View>

      {/* Sentence Display */}
      <View style={styles.sentenceContainer}>
        <Text style={styles.sentenceLabel}>Sentence:</Text>
        <Text style={styles.sentence}>
          {sentence.replace('_____', `[${correctAnswer}]`)}
        </Text>
      </View>

      {/* Answer Display */}
      <View style={styles.answerContainer}>
        <Text style={styles.answerLabel}>Your answer:</Text>
        <Text
          style={[
            styles.answerText,
            isCorrect ? styles.answerTextCorrect : styles.answerTextIncorrect,
          ]}
        >
          {userAnswer}
        </Text>
      </View>

      {/* Show correct answer if wrong */}
      {!isCorrect && (
        <View style={styles.correctAnswerContainer}>
          <Text style={styles.correctAnswerLabel}>Correct answer:</Text>
          <Text style={styles.correctAnswerText}>
            {correctAnswer}
          </Text>
        </View>
      )}

      {/* Points */}
      <View style={styles.pointsContainer}>
        <Text style={styles.pointsLabel}>Points earned:</Text>
        <Text style={styles.pointsValue}>
          +{pointsEarned}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        {onBack && (
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonTextSecondary}>← Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.button, styles.buttonPrimary]}
          onPress={onNext}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            {onBack ? 'Next' : 'Next Exercise →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.neutral[0],
      borderRadius: theme.borders.radius.lg,
      padding: theme.spacing[4],
      gap: theme.spacing[4],
      marginVertical: theme.spacing[3],
    },

    // Header
    header: {
      borderRadius: theme.borders.radius.md,
      paddingVertical: theme.spacing[4],
      paddingHorizontal: theme.spacing[3],
      alignItems: 'center',
      gap: theme.spacing[2],
    },

    headerSuccess: {
      backgroundColor: '#E8F5E9', // Light green
    },

    headerError: {
      backgroundColor: '#FFEBEE', // Light red
    },

    icon: {
      fontSize: 40,
      fontWeight: '700',
      color: '#2E7D32',
    },

    resultText: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '600',
      color: theme.colors.neutral[800],
    },

    // Sentence Container
    sentenceContainer: {
      gap: theme.spacing[2],
    },

    sentenceLabel: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '700',
      color: theme.colors.primary[500],
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    sentence: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[800],
      lineHeight: 24,
      backgroundColor: theme.colors.neutral[50],
      padding: theme.spacing[3],
      borderRadius: theme.borders.radius.md,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary[200],
    },

    // Answer Container
    answerContainer: {
      gap: theme.spacing[2],
    },

    answerLabel: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '700',
      color: theme.colors.neutral[600],
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    answerText: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: '600',
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      borderRadius: theme.borders.radius.md,
      textAlign: 'center',
    },

    answerTextCorrect: {
      backgroundColor: '#C8E6C9', // Light green
      color: '#2E7D32', // Dark green
    },

    answerTextIncorrect: {
      backgroundColor: '#FFCDD2', // Light red
      color: '#C62828', // Dark red
    },

    // Correct Answer Container
    correctAnswerContainer: {
      gap: theme.spacing[1],
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      backgroundColor: '#F3E5F5', // Light purple
      borderRadius: theme.borders.radius.md,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary[300],
    },

    correctAnswerLabel: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: '600',
      color: theme.colors.neutral[700],
      textTransform: 'uppercase',
    },

    correctAnswerText: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '700',
      color: theme.colors.primary[600],
    },

    // Points Container
    pointsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[3],
      backgroundColor: theme.colors.primary[50],
      borderRadius: theme.borders.radius.md,
      borderWidth: 1,
      borderColor: theme.colors.primary[200],
    },

    pointsLabel: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: '600',
      color: theme.colors.neutral[700],
    },

    pointsValue: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: '700',
      color: theme.colors.primary[500],
    },

    // Button Container
    buttonContainer: {
      flexDirection: 'row',
      gap: theme.spacing[2],
      marginTop: theme.spacing[2],
    },

    button: {
      flex: 1,
      paddingVertical: theme.spacing[3],
      borderRadius: theme.borders.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    buttonPrimary: {
      backgroundColor: theme.colors.primary[500],
    },

    buttonSecondary: {
      backgroundColor: theme.colors.neutral[200],
      borderWidth: 1,
      borderColor: theme.colors.neutral[300],
    },

    buttonText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: '#FFFFFF',
    },

    buttonTextSecondary: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.neutral[700],
    },
  });
};

export default ExerciseResults;
