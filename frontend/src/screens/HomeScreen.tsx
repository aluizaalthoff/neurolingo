/**
 * Home Screen / Dashboard
 * Main screen showing documents, learning stats, and quick actions
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Button, Card, Input } from '../components';
import { theme } from '../theme';

interface Document {
  id: string;
  title: string;
  language: string;
  progress: number;
  wordsLearned: number;
  totalWords: number;
}

interface LearningStats {
  totalWordsLearned: number;
  streak: number;
  level: number;
  nextMilestone: number;
}

const HomeScreen: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [stats, setStats] = useState<LearningStats | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // TODO: Load documents and stats from Firebase
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Mock data for demonstration
    setDocuments([
      {
        id: '1',
        title: 'The Great Gatsby',
        language: 'English',
        progress: 65,
        wordsLearned: 45,
        totalWords: 120,
      },
      {
        id: '2',
        title: 'English News Article',
        language: 'English',
        progress: 35,
        wordsLearned: 18,
        totalWords: 95,
      },
      {
        id: '3',
        title: 'English Short Story',
        language: 'English',
        progress: 80,
        wordsLearned: 62,
        totalWords: 78,
      },
    ]);

    setStats({
      totalWordsLearned: 125,
      streak: 7,
      level: 5,
      nextMilestone: 150,
    });
  };

  const handleUploadDocument = () => {
    // TODO: Implement document upload
    console.log('Upload document');
  };

  const handleStartDocument = (id: string) => {
    // TODO: Navigate to PDF viewer
    console.log('Start document:', id);
  };

  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back!</Text>
          <Text style={styles.subGreeting}>Keep improving your English</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            variant="outlined"
            size="base"
          />
        </View>

        {/* Stats Card */}
        {stats && (
          <Card variant="elevated" size="base" style={styles.statsCard}>
            <View style={styles.statsContent}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Words Learned</Text>
                <Text style={styles.statValue}>{stats.totalWordsLearned}</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Daily Streak</Text>
                <Text style={styles.statValue}>{stats.streak} days</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Your Level</Text>
                <Text style={styles.statValue}>{stats.level}</Text>
              </View>
            </View>

            {/* Progress bar */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Next Level: {stats.nextMilestone} words</Text>
                <Text style={styles.progressPercent}>
                  {Math.round((stats.totalWordsLearned / stats.nextMilestone) * 100)}%
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${(stats.totalWordsLearned / stats.nextMilestone) * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
          </Card>
        )}

        {/* Documents Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Documents</Text>
            <Button
              label="+ Add"
              onPress={handleUploadDocument}
              size="small"
              variant="primary"
            />
          </View>

          {documents.length === 0 ? (
            <Card variant="outlined" size="large" style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                No documents yet. Upload a PDF to start learning!
              </Text>
              <Button
                label="Upload Document"
                onPress={handleUploadDocument}
                variant="primary"
                fullWidth
                style={styles.emptyStateButton}
              />
            </Card>
          ) : (
            <View style={styles.documentsGrid}>
              {documents.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  document={doc}
                  onPress={() => handleStartDocument(doc.id)}
                />
              ))}
            </View>
          )}
        </View>

        {/* Quick Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning Tips</Text>
          <Card variant="default" size="base">
            <Text style={styles.tipTitle}>💡 Pro Tip</Text>
            <Text style={styles.tipContent}>
              Study just 15 minutes daily! Consistent practice with spaced repetition
              is the secret to mastering vocabulary.
            </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Document Card Component
interface DocumentCardProps {
  document: Document;
  onPress: () => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ document, onPress }) => {
  const styles = useStyles();

  return (
    <Card
      variant="interactive"
      size="base"
      onPress={onPress}
      style={styles.documentCard}
    >
      <View style={styles.documentHeader}>
        <View style={styles.documentInfo}>
          <Text style={styles.documentTitle}>{document.title}</Text>
          <Text style={styles.documentLanguage}>{document.language}</Text>
        </View>
        <View style={styles.documentBadge}>
          <Text style={styles.documentBadgeText}>{document.progress}%</Text>
        </View>
      </View>

      <View style={styles.documentStats}>
        <Text style={styles.documentStatText}>
          {document.wordsLearned} / {document.totalWords} words
        </Text>
      </View>

      {/* Progress bar */}
      <View style={styles.documentProgressBar}>
        <View
          style={[
            styles.documentProgressFill,
            { width: `${document.progress}%` },
          ]}
        />
      </View>
    </Card>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.neutral[0],
    },

    scrollView: {
      flex: 1,
    },

    scrollContent: {
      paddingVertical: theme.spacing[4],
      gap: theme.spacing[6],
    },

    // Header
    header: {
      paddingHorizontal: theme.spacing[4],
      marginBottom: theme.spacing[2],
    },

    greeting: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: '700',
      color: theme.colors.neutral[900],
      marginBottom: theme.spacing[1],
    },

    subGreeting: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
    },

    // Search Section
    searchSection: {
      paddingHorizontal: theme.spacing[4],
    },

    // Stats Card
    statsCard: {
      marginHorizontal: theme.spacing[4],
      backgroundColor: theme.colors.primary[50],
      borderColor: theme.colors.primary[100],
      borderWidth: 1,
    },

    statsContent: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: theme.spacing[4],
    },

    statItem: {
      alignItems: 'center',
      flex: 1,
    },

    statLabel: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.neutral[600],
      marginBottom: theme.spacing[1],
      fontWeight: '500',
    },

    statValue: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: '700',
      color: theme.colors.primary[600],
    },

    statDivider: {
      width: 1,
      backgroundColor: theme.colors.primary[200],
    },

    progressSection: {
      borderTopWidth: 1,
      borderTopColor: theme.colors.primary[100],
      paddingTop: theme.spacing[3],
    },

    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing[2],
    },

    progressLabel: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[700],
      fontWeight: '600',
    },

    progressPercent: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.primary[600],
      fontWeight: '600',
    },

    progressBar: {
      height: 8,
      backgroundColor: theme.colors.primary[100],
      borderRadius: theme.borders.radius.full,
      overflow: 'hidden',
    },

    progressFill: {
      height: '100%',
      backgroundColor: theme.colors.primary[500],
      borderRadius: theme.borders.radius.full,
    },

    // Section
    section: {
      paddingHorizontal: theme.spacing[4],
      gap: theme.spacing[3],
    },

    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    sectionTitle: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: '700',
      color: theme.colors.neutral[900],
    },

    // Documents Grid
    documentsGrid: {
      gap: theme.spacing[3],
    },

    documentCard: {
      borderColor: theme.colors.neutral[200],
      borderWidth: 1,
    },

    documentHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: theme.spacing[2],
    },

    documentInfo: {
      flex: 1,
      gap: theme.spacing[1],
    },

    documentTitle: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: '700',
      color: theme.colors.neutral[900],
    },

    documentLanguage: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
    },

    documentBadge: {
      backgroundColor: theme.colors.primary[100],
      paddingHorizontal: theme.spacing[2],
      paddingVertical: theme.spacing[1],
      borderRadius: theme.borders.radius.md,
      marginLeft: theme.spacing[2],
    },

    documentBadgeText: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: '700',
      color: theme.colors.primary[600],
    },

    documentStats: {
      marginBottom: theme.spacing[2],
    },

    documentStatText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
    },

    documentProgressBar: {
      height: 6,
      backgroundColor: theme.colors.neutral[200],
      borderRadius: theme.borders.radius.full,
      overflow: 'hidden',
    },

    documentProgressFill: {
      height: '100%',
      backgroundColor: theme.colors.primary[500],
      borderRadius: theme.borders.radius.full,
    },

    // Empty State
    emptyState: {
      alignItems: 'center',
      gap: theme.spacing[3],
      backgroundColor: theme.colors.neutral[50],
    },

    emptyStateText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[600],
      textAlign: 'center',
      lineHeight: 24,
    },

    emptyStateButton: {
      marginTop: theme.spacing[2],
    },

    // Tips Section
    tipTitle: {
      fontSize: theme.typography.fontSize.base,
      fontWeight: '700',
      color: theme.colors.neutral[900],
      marginBottom: theme.spacing[2],
    },

    tipContent: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[700],
      lineHeight: 24,
    },
  });
};

export default HomeScreen;
