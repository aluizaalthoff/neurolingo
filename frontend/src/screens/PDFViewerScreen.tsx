/**
 * PDF Viewer Screen
 * Display PDF with word highlighting and underline functionality
 * Full-screen with floating toolbar
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  Alert,
  Dimensions,
} from 'react-native';
import { theme } from '../theme';
import { Button, WordExplanationModal } from '../components';
import pdfService from '../services/pdfService';
import { getWordExplanation } from '../services/claudeService';
import useHighlightStore, { Highlight } from '../store/highlightStore';
import { PDFPage } from '../services/pdfService';
import { WordExplanation } from '../components/WordExplanationModal';
import { usePersistence } from '../hooks/usePersistence';

interface PDFViewerScreenProps {
  documentId: string;
  documentTitle: string;
  documentUrl: string;
}

const PDFViewerScreen: React.FC<PDFViewerScreenProps> = ({
  documentId,
  documentTitle,
  documentUrl,
}) => {
  // State
  const [pages, setPages] = useState<PDFPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedText, setSelectedText] = useState('');
  const [showToolbar, setShowToolbar] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Modal state
  const [showExplanationModal, setShowExplanationModal] = useState(false);
  const [selectedWord, setSelectedWord] = useState('');
  const [wordExplanation, setWordExplanation] = useState<WordExplanation | null>(null);
  const [explanationLoading, setExplanationLoading] = useState(false);

  // Store
  const highlights = useHighlightStore((state) => state.highlights);
  const addHighlight = useHighlightStore((state) => state.addHighlight);
  const removeHighlight = useHighlightStore((state) => state.removeHighlight);
  const updateHighlight = useHighlightStore((state) => state.updateHighlight);
  const setKnowledgeRating = useHighlightStore((state) => state.setKnowledgeRating);
  const getHighlightsByPage = useHighlightStore((state) => state.getHighlightsByPage);

  const scrollViewRef = useRef<ScrollView>(null);
  const styles = useStyles();

  // Initialize persistence (loads and syncs highlights with AsyncStorage)
  usePersistence();

  // Load PDF on mount
  useEffect(() => {
    loadPDF();
  }, [documentUrl]);

  const loadPDF = async () => {
    try {
      setLoading(true);
      await pdfService.loadPDF(documentUrl);
      const pdfPages = pdfService.getPages();
      setPages(pdfPages);
    } catch (error) {
      Alert.alert('Error', 'Failed to load PDF file');
      console.error('PDF loading error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectWord = (word: string, pageNumber: number, charIndex: number) => {
    // Check if word is already highlighted
    const existingHighlight = highlights.find(
      h => h.wordText === word && h.pageNumber === pageNumber && h.charIndex === charIndex
    );

    if (existingHighlight) {
      removeHighlight(existingHighlight.id);
    } else {
      // Add new highlight
      const highlight: Highlight = {
        id: `${pageNumber}-${charIndex}-${word}`,
        wordText: word,
        pageNumber,
        charIndex,
        color: 'yellow',
        createdAt: new Date(),
        wordState: 'underlined',
      };
      addHighlight(highlight);
    }

    // Open explanation modal
    openWordExplanation(word);
  };

  const openWordExplanation = async (word: string) => {
    setSelectedWord(word);
    setShowExplanationModal(true);
    setExplanationLoading(true);
    setWordExplanation(null);

    try {
      const explanation = await getWordExplanation(word);
      setWordExplanation(explanation);
    } catch (error) {
      console.error('Error fetching word explanation:', error);
      setWordExplanation({
        word,
        definition: 'Failed to load definition',
        error: error instanceof Error ? error.message : 'An error occurred',
      });
    } finally {
      setExplanationLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowExplanationModal(false);
    setSelectedWord('');
    setWordExplanation(null);
  };

  const handleMarkAsLearning = () => {
    // Update word state to "learning"
    const highlight = highlights.find(h => h.wordText === selectedWord);
    if (highlight) {
      // Create updated highlight
      const updated: Highlight = {
        ...highlight,
        wordState: 'learning',
      };
      removeHighlight(highlight.id);
      addHighlight(updated);
    }
    handleCloseModal();
  };

  const handleMarkAsKnown = () => {
    // Update word state to "known"
    const highlight = highlights.find(h => h.wordText === selectedWord);
    if (highlight) {
      // Create updated highlight
      const updated: Highlight = {
        ...highlight,
        wordState: 'known',
      };
      removeHighlight(highlight.id);
      addHighlight(updated);
    }
    handleCloseModal();
  };

  // Week 4: Note and Rating handlers
  const getCurrentHighlight = () => {
    return highlights.find(h => h.wordText === selectedWord);
  };

  const handleNoteSave = (note: string) => {
    const highlight = getCurrentHighlight();
    if (highlight) {
      updateHighlight(highlight.id, { note });
    }
  };

  const handleRatingChange = (rating: number) => {
    const highlight = getCurrentHighlight();
    if (highlight) {
      setKnowledgeRating(highlight.id, rating);
    }
  };

  const handleNextPage = () => {
    if (currentPage < pages.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const pageHighlights = getHighlightsByPage(currentPage);
  const currentPageData = pages[currentPage - 1];

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary[500]} />
          <Text style={styles.loadingText}>Loading document...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (pages.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No content found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {documentTitle}
        </Text>
        <Text style={styles.pageInfo}>
          Page {currentPage} of {pages.length}
        </Text>
      </View>

      {/* PDF Content */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {currentPageData && (
          <PDFPageRenderer
            page={currentPageData}
            highlights={pageHighlights}
            onSelectWord={handleSelectWord}
          />
        )}
      </ScrollView>

      {/* Floating Toolbar */}
      {showToolbar && (
        <View style={styles.toolbar}>
          {/* Navigation */}
          <View style={styles.toolbarNavigation}>
            <TouchableOpacity
              style={[styles.toolbarButton, currentPage === 1 && styles.toolbarButtonDisabled]}
              onPress={handlePreviousPage}
              disabled={currentPage === 1}
            >
              <Text style={styles.toolbarButtonText}>← Previous</Text>
            </TouchableOpacity>

            <View style={styles.toolbarDivider} />

            <TouchableOpacity
              style={[
                styles.toolbarButton,
                currentPage === pages.length && styles.toolbarButtonDisabled,
              ]}
              onPress={handleNextPage}
              disabled={currentPage === pages.length}
            >
              <Text style={styles.toolbarButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.toolbarStats}>
            <Text style={styles.toolbarStatText}>
              📌 {pageHighlights.length} words highlighted
            </Text>
            {isSyncing && (
              <Text style={styles.toolbarStatText}>
                ↻ Saving...
              </Text>
            )}
          </View>
        </View>
      )}

      {/* Toggle Toolbar Button */}
      <TouchableOpacity
        style={styles.toggleToolbarButton}
        onPress={() => setShowToolbar(!showToolbar)}
      >
        <Text style={styles.toggleToolbarButtonText}>{showToolbar ? '▼' : '▲'}</Text>
      </TouchableOpacity>

      {/* Word Explanation Modal */}
      <WordExplanationModal
        visible={showExplanationModal}
        word={selectedWord}
        explanation={wordExplanation}
        isLoading={explanationLoading}
        onClose={handleCloseModal}
        onMarkAsLearning={handleMarkAsLearning}
        onMarkAsKnown={handleMarkAsKnown}
        note={getCurrentHighlight()?.note || ''}
        knowledgeRating={getCurrentHighlight()?.knowledgeRating || 0}
        onNoteSave={handleNoteSave}
        onRatingChange={handleRatingChange}
      />
    </SafeAreaView>
  );
};

// PDF Page Renderer Component
interface PDFPageRendererProps {
  page: PDFPage;
  highlights: Highlight[];
  onSelectWord: (word: string, pageNumber: number, charIndex: number) => void;
}

const PDFPageRenderer: React.FC<PDFPageRendererProps> = ({
  page,
  highlights,
  onSelectWord,
}) => {
  const styles = useStyles();

  // Split text into words
  const words = page.text.split(/(\s+)/); // Keep whitespace
  let charIndex = 0;
  let wordIndex = 0;

  return (
    <View style={styles.pageContainer}>
      <View style={styles.pageContent}>
        {words.map((segment, idx) => {
          const isWhitespace = /^\s+$/.test(segment);

          if (isWhitespace) {
            charIndex += segment.length;
            return <Text key={idx}>{segment}</Text>;
          }

          const currentCharIndex = charIndex;
          const currentWordIndex = wordIndex;
          charIndex += segment.length;
          wordIndex++;

          // Check if this word is highlighted
          const isHighlighted = highlights.some(
            h => h.charIndex === currentCharIndex && h.wordText === segment
          );

          return (
            <TouchableOpacity
              key={idx}
              onPress={() =>
                onSelectWord(segment, page.pageNumber, currentCharIndex)
              }
              style={[
                styles.wordButton,
                isHighlighted && styles.wordButtonHighlighted,
              ]}
            >
              <Text
                style={[
                  styles.wordText,
                  isHighlighted && styles.wordTextHighlighted,
                ]}
              >
                {segment}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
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
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[2],
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.neutral[200],
      backgroundColor: theme.colors.neutral[50],
    },

    title: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '700',
      color: theme.colors.neutral[900],
      marginBottom: theme.spacing[1],
    },

    pageInfo: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
    },

    // Scroll View
    scrollView: {
      flex: 1,
    },

    scrollContent: {
      paddingBottom: theme.spacing[20], // Space for toolbar
    },

    // Page Container
    pageContainer: {
      minHeight: screenHeight - 200,
      backgroundColor: theme.colors.neutral[0],
      padding: theme.spacing[4],
    },

    pageContent: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing[1],
    },

    // Word Styling
    wordButton: {
      paddingHorizontal: theme.spacing[1],
      paddingVertical: 2,
      borderRadius: theme.borders.radius.sm,
    },

    wordButtonHighlighted: {
      backgroundColor: '#FFEB3B', // Yellow highlight
      borderWidth: 2,
      borderColor: theme.colors.primary[500],
    },

    wordText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[900],
      lineHeight: 24,
    },

    wordTextHighlighted: {
      fontWeight: '600',
      color: theme.colors.neutral[900],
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

    // Empty State
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    emptyText: {
      fontSize: theme.typography.fontSize.lg,
      color: theme.colors.neutral[600],
    },

    // Toolbar
    toolbar: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.colors.primary[500],
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[3],
      borderTopLeftRadius: theme.borders.radius.lg,
      borderTopRightRadius: theme.borders.radius.lg,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.15,
          shadowRadius: 4,
        },
        android: {
          elevation: 5,
        },
      }),
    },

    toolbarNavigation: {
      flexDirection: 'row',
      gap: theme.spacing[2],
      marginBottom: theme.spacing[2],
    },

    toolbarButton: {
      flex: 1,
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: theme.borders.radius.md,
      alignItems: 'center',
    },

    toolbarButtonDisabled: {
      opacity: 0.5,
    },

    toolbarButtonText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontSize: theme.typography.fontSize.sm,
    },

    toolbarDivider: {
      width: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },

    toolbarStats: {
      alignItems: 'center',
    },

    toolbarStatText: {
      color: '#FFFFFF',
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '500',
    },

    // Toggle Toolbar Button
    toggleToolbarButton: {
      position: 'absolute',
      bottom: theme.spacing[2],
      right: theme.spacing[4],
      width: 44,
      height: 44,
      borderRadius: theme.borders.radius.full,
      backgroundColor: theme.colors.primary[500],
      justifyContent: 'center',
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.15,
          shadowRadius: 3,
        },
        android: {
          elevation: 4,
        },
      }),
    },

    toggleToolbarButtonText: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '700',
    },
  });
};

export default PDFViewerScreen;
