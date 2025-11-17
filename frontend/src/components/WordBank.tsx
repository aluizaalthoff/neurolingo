/**
 * Word Bank Component
 * Displays words for selection in sentence construction exercises
 */

import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { theme } from '../theme';

export interface WordBankProps {
  words: string[];
  onSelectWord: (word: string) => void;
  selectedWord?: string;
  correctAnswer?: string;
  showFeedback?: boolean; // Show correct/incorrect feedback
  disabled?: boolean;
  layout?: 'grid' | 'horizontal';
}

const WordBank: React.FC<WordBankProps> = ({
  words,
  onSelectWord,
  selectedWord,
  correctAnswer,
  showFeedback = false,
  disabled = false,
  layout = 'grid',
}) => {
  const styles = useStyles();

  const getWordButtonStyle = (word: string) => {
    const baseStyle = [styles.wordButton];

    if (disabled) {
      baseStyle.push(styles.wordButtonDisabled);
    }

    // Show feedback if enabled
    if (showFeedback && selectedWord && word === selectedWord) {
      if (selectedWord.toLowerCase() === correctAnswer?.toLowerCase()) {
        baseStyle.push(styles.wordButtonCorrect);
      } else {
        baseStyle.push(styles.wordButtonIncorrect);
      }
    } else if (selectedWord === word) {
      // Normal selection highlight
      baseStyle.push(styles.wordButtonSelected);
    }

    return baseStyle;
  };

  const getWordTextStyle = (word: string) => {
    if (showFeedback && selectedWord && word === selectedWord) {
      return styles.wordTextFeedback;
    }
    if (selectedWord === word) {
      return styles.wordTextSelected;
    }
    return styles.wordText;
  };

  const getFeedbackIcon = (word: string) => {
    if (!showFeedback || !selectedWord || word !== selectedWord) {
      return null;
    }
    return selectedWord.toLowerCase() === correctAnswer?.toLowerCase() ? '✓' : '✗';
  };

  return (
    <View
      style={[
        styles.container,
        layout === 'horizontal' && styles.containerHorizontal,
      ]}
    >
      {layout === 'grid' ? (
        <View style={styles.gridContainer}>
          {words.map((word, idx) => (
            <TouchableOpacity
              key={idx}
              style={getWordButtonStyle(word)}
              onPress={() => !disabled && onSelectWord(word)}
              disabled={disabled}
              activeOpacity={0.7}
            >
              <Text style={getWordTextStyle(word)}>{word}</Text>
              {getFeedbackIcon(word) && (
                <Text style={styles.feedbackIcon}>
                  {getFeedbackIcon(word)}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.horizontalContainer}>
          {words.map((word, idx) => (
            <TouchableOpacity
              key={idx}
              style={getWordButtonStyle(word)}
              onPress={() => !disabled && onSelectWord(word)}
              disabled={disabled}
              activeOpacity={0.7}
            >
              <Text style={getWordTextStyle(word)}>{word}</Text>
              {getFeedbackIcon(word) && (
                <Text style={styles.feedbackIcon}>
                  {getFeedbackIcon(word)}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    container: {
      marginVertical: theme.spacing[4],
    },

    containerHorizontal: {
      marginVertical: theme.spacing[3],
    },

    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing[3],
      justifyContent: 'space-between',
    },

    horizontalContainer: {
      flexDirection: 'row',
      gap: theme.spacing[2],
      flexWrap: 'wrap',
      justifyContent: 'center',
    },

    // Word Button Styles
    wordButton: {
      minHeight: 48,
      minWidth: '48%',
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      borderRadius: theme.borders.radius.md,
      backgroundColor: theme.colors.neutral[100],
      borderWidth: 2,
      borderColor: theme.colors.neutral[200],
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: theme.spacing[2],
    },

    wordButtonSelected: {
      backgroundColor: theme.colors.primary[500],
      borderColor: theme.colors.primary[600],
    },

    wordButtonCorrect: {
      backgroundColor: '#4CAF50', // Green
      borderColor: '#2E7D32',
    },

    wordButtonIncorrect: {
      backgroundColor: '#F44336', // Red
      borderColor: '#C62828',
    },

    wordButtonDisabled: {
      opacity: 0.6,
    },

    // Text Styles
    wordText: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: '600',
      color: theme.colors.neutral[800],
      textAlign: 'center',
    },

    wordTextSelected: {
      color: '#FFFFFF',
    },

    wordTextFeedback: {
      color: '#FFFFFF',
    },

    // Feedback Icon
    feedbackIcon: {
      fontSize: 20,
      fontWeight: '700',
    },
  });
};

export default WordBank;
