/**
 * PDF Viewer Screen
 * Display PDF using react-native-pdf with word highlighting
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
import PDFView from 'react-native-pdf';
import { theme } from '../theme';
import { Button, WordExplanationModal } from '../components';
import pdfService from '../services/pdfService';
import { getWordExplanation } from '../services/claudeService';
import useHighlightStore, { Highlight } from '../store/highlightStore';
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
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showToolbar, setShowToolbar] = useState(true);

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
    } catch (error) {
      Alert.alert('Error', 'Failed to load PDF file');
      console.error('PDF loading error:', error);
    } finally {
      setLoading(false);
    }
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

  const handleSelectWord = (word: string) => {
    // Check if word is already highlighted
    const existingHighlight = highlights.find(
      h => h.wordText === word && h.pageNumber === currentPage
    );

    if (existingHighlight) {
      removeHighlight(existingHighlight.id);
    } else {
      // Add new highlight
      const highlight: Highlight = {
        id: `${currentPage}-${word}-${Date.now()}`,
        wordText: word,
        pageNumber: currentPage,
        charIndex: 0,
        color: 'yellow',
        createdAt: new Date(),
        wordState: 'underlined',
      };
      addHighlight(highlight);
    }

    // Open explanation modal
    openWordExplanation(word);
  };

  const handleCloseModal = () => {
    setShowExplanationModal(false);
    setSelectedWord('');
    setWordExplanation(null);
  };

  const handleMarkAsLearning = () => {
    const highlight = highlights.find(h => h.wordText === selectedWord);
    if (highlight) {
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
    const highlight = highlights.find(h => h.wordText === selectedWord);
    if (highlight) {
      const updated: Highlight = {
        ...highlight,
        wordState: 'known',
      };
      removeHighlight(highlight.id);
      addHighlight(updated);
    }
    handleCloseModal();
  };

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
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const pageHighlights = getHighlightsByPage(currentPage);
  const pdfPath = pdfService.getPDFPath();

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

  if (!pdfPath) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No document found</Text>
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
          Page {currentPage} of {totalPages}
        </Text>
      </View>

      {/* PDF Viewer */}
      <View style={styles.pdfContainer}>
        <PDFView
          source={{ uri: pdfPath, cache: true }}
          style={styles.pdfView}
          page={currentPage}
          onLoadComplete={(numberOfPages: number) => {
            setTotalPages(numberOfPages);
            pdfService.setPageCount(numberOfPages);
            setLoading(false);
          }}
          onPageChanged={(page: number) => {
            setCurrentPage(page);
          }}
          onError={(error) => {
            console.error('PDF error:', error);
            Alert.alert('Error', 'Failed to load PDF');
          }}
          enablePaging={true}
          enableAntialiasing={true}
          horizontal={false}
          progressIndicator={(loaded, total) => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary[500]} />
              <Text style={styles.loadingText}>
                Loading page {loaded}/{total}...
              </Text>
            </View>
          )}
        />
      </View>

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
                currentPage === totalPages && styles.toolbarButtonDisabled,
              ]}
              onPress={handleNextPage}
              disabled={currentPage === totalPages}
            >
              <Text style={styles.toolbarButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.toolbarStats}>
            <Text style={styles.toolbarStatText}>
              📌 {pageHighlights.length} words highlighted
            </Text>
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

    // PDF Container
    pdfContainer: {
      flex: 1,
      backgroundColor: theme.colors.neutral[100],
    },

    pdfView: {
      flex: 1,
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
