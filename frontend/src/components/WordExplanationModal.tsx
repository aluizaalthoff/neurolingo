/**
 * Word Explanation Modal
 * Displays word definition, pronunciation, examples, and translations
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { theme } from '../theme';
import StarRating from './StarRating';
import NotesEditor from './NotesEditor';

export interface WordExplanation {
  word: string;
  pronunciation?: string;
  partOfSpeech?: string;
  definition: string;
  examples?: string[];
  synonyms?: string[];
  isLoading?: boolean;
  error?: string;
}

interface WordExplanationModalProps {
  visible: boolean;
  word: string;
  explanation: WordExplanation | null;
  isLoading: boolean;
  onClose: () => void;
  onMarkAsLearning?: () => void;
  onMarkAsKnown?: () => void;

  // Week 4: Notes and Rating
  note?: string;
  knowledgeRating?: number;
  onNoteSave?: (note: string) => void;
  onRatingChange?: (rating: number) => void;
}

const WordExplanationModal: React.FC<WordExplanationModalProps> = ({
  visible,
  word,
  explanation,
  isLoading,
  onClose,
  onMarkAsLearning,
  onMarkAsKnown,
  note = '',
  knowledgeRating = 0,
  onNoteSave,
  onRatingChange,
}) => {
  const styles = useStyles();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text style={styles.wordTitle}>{word}</Text>
              {explanation?.pronunciation && (
                <Text style={styles.pronunciation}>
                  {explanation.pronunciation}
                </Text>
              )}
            </View>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView
            style={styles.contentScroll}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={true}
          >
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator
                  size="large"
                  color={theme.colors.primary[500]}
                />
                <Text style={styles.loadingText}>
                  Finding definition...
                </Text>
              </View>
            ) : explanation?.error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>
                  {explanation.error}
                </Text>
                <Text style={styles.errorSubtext}>
                  Try searching online or check back later
                </Text>
              </View>
            ) : explanation ? (
              <>
                {/* Part of Speech */}
                {explanation.partOfSpeech && (
                  <View style={styles.section}>
                    <Text style={styles.partOfSpeech}>
                      {explanation.partOfSpeech}
                    </Text>
                  </View>
                )}

                {/* Definition */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>Definition</Text>
                  <Text style={styles.definition}>
                    {explanation.definition}
                  </Text>
                </View>

                {/* Examples */}
                {explanation.examples && explanation.examples.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Examples</Text>
                    {explanation.examples.map((example, idx) => (
                      <View key={idx} style={styles.exampleContainer}>
                        <Text style={styles.exampleText}>
                          {'"'}
                          {example}
                          {'"'}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Synonyms */}
                {explanation.synonyms && explanation.synonyms.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Similar Words</Text>
                    <View style={styles.synonymsContainer}>
                      {explanation.synonyms.map((synonym, idx) => (
                        <View key={idx} style={styles.synonym}>
                          <Text style={styles.synonymText}>{synonym}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {/* Week 4: Knowledge Rating */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>How well do you know this word?</Text>
                  <StarRating
                    rating={knowledgeRating}
                    onRatingChange={onRatingChange || (() => {})}
                    size="large"
                    interactive={true}
                    showLabel={true}
                  />
                </View>

                {/* Week 4: Notes */}
                <View style={styles.section}>
                  <NotesEditor
                    initialNote={note}
                    onNoteSave={onNoteSave || (() => {})}
                    editable={true}
                  />
                </View>
              </>
            ) : null}
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.actionBar}>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonSecondary]}
              onPress={onMarkAsLearning}
              activeOpacity={0.7}
            >
              <Text style={styles.actionButtonTextSecondary}>
                Learning
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonPrimary]}
              onPress={onMarkAsKnown}
              activeOpacity={0.7}
            >
              <Text style={styles.actionButtonText}>
                I Know This
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },

    container: {
      backgroundColor: theme.colors.neutral[0],
      borderTopLeftRadius: theme.borders.radius.xl,
      borderTopRightRadius: theme.borders.radius.xl,
      maxHeight: '85%',
      overflow: 'hidden',
      paddingTop: 0,
    },

    // Header
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingHorizontal: theme.spacing[4],
      paddingTop: theme.spacing[4],
      paddingBottom: theme.spacing[2],
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.neutral[200],
      backgroundColor: theme.colors.neutral[50],
    },

    headerContent: {
      flex: 1,
    },

    wordTitle: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: '700',
      color: theme.colors.primary[500],
      marginBottom: theme.spacing[1],
    },

    pronunciation: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[500],
      fontStyle: 'italic',
    },

    closeButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: theme.colors.neutral[200],
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: theme.spacing[2],
    },

    closeButtonText: {
      fontSize: 18,
      color: theme.colors.neutral[600],
      fontWeight: '600',
    },

    // Content
    contentScroll: {
      flex: 1,
    },

    contentContainer: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[4],
      paddingBottom: theme.spacing[6],
    },

    // Loading
    loadingContainer: {
      height: 200,
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing[3],
    },

    loadingText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
    },

    // Error
    errorContainer: {
      paddingVertical: theme.spacing[6],
      alignItems: 'center',
      gap: theme.spacing[2],
    },

    errorText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.semantic.error[500],
      textAlign: 'center',
      fontWeight: '500',
    },

    errorSubtext: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[500],
      textAlign: 'center',
    },

    // Sections
    section: {
      marginBottom: theme.spacing[5],
    },

    sectionLabel: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '700',
      color: theme.colors.primary[500],
      marginBottom: theme.spacing[2],
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    partOfSpeech: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
      fontStyle: 'italic',
      fontWeight: '500',
    },

    definition: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[800],
      lineHeight: 22,
      letterSpacing: 0.3,
    },

    exampleContainer: {
      marginBottom: theme.spacing[3],
      paddingLeft: theme.spacing[3],
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.primary[200],
    },

    exampleText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[700],
      lineHeight: 20,
      fontStyle: 'italic',
    },

    synonymsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing[2],
    },

    synonym: {
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[1.5],
      backgroundColor: theme.colors.primary[100],
      borderRadius: theme.borders.radius.full,
      borderWidth: 1,
      borderColor: theme.colors.primary[200],
    },

    synonymText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.primary[600],
      fontWeight: '500',
    },

    // Action Bar
    actionBar: {
      flexDirection: 'row',
      gap: theme.spacing[2],
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      borderTopWidth: 1,
      borderTopColor: theme.colors.neutral[200],
      backgroundColor: theme.colors.neutral[50],
    },

    actionButton: {
      flex: 1,
      paddingVertical: theme.spacing[3],
      borderRadius: theme.borders.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    actionButtonPrimary: {
      backgroundColor: theme.colors.primary[500],
    },

    actionButtonSecondary: {
      backgroundColor: theme.colors.neutral[200],
      borderWidth: 1,
      borderColor: theme.colors.neutral[300],
    },

    actionButtonText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: '#FFFFFF',
    },

    actionButtonTextSecondary: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.neutral[700],
    },
  });
};

export default WordExplanationModal;
