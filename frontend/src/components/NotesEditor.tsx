/**
 * Notes Editor Component
 * Allows users to add and edit personal notes for words
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
  Keyboard,
} from 'react-native';
import { theme } from '../theme';

interface NotesEditorProps {
  initialNote?: string;
  onNoteSave: (note: string) => void;
  onCancel?: () => void;
  editable?: boolean; // True to show edit mode, false for read-only
}

const NotesEditor: React.FC<NotesEditorProps> = ({
  initialNote = '',
  onNoteSave,
  onCancel,
  editable = true,
}) => {
  const [note, setNote] = useState(initialNote);
  const [isEditing, setIsEditing] = useState(editable && !initialNote);
  const styles = useStyles();

  const handleSave = () => {
    onNoteSave(note);
    setIsEditing(false);
    Keyboard.dismiss();
  };

  const handleCancel = () => {
    setNote(initialNote);
    setIsEditing(false);
    Keyboard.dismiss();
    onCancel?.();
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <View style={styles.editorContainer}>
        <Text style={styles.label}>
          Add a personal note about this word:
        </Text>

        <TextInput
          style={styles.textInput}
          placeholder="Write your notes here... (e.g., 'Remember: related to...')"
          placeholderTextColor={theme.colors.neutral[400]}
          value={note}
          onChangeText={setNote}
          multiline
          numberOfLines={4}
          maxLength={500}
          textAlignVertical="top"
        />

        <Text style={styles.characterCount}>
          {note.length} / 500
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={handleCancel}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.saveButton,
              note.trim().length === 0 && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={note.trim().length === 0}
            activeOpacity={0.7}
          >
            <Text style={styles.saveButtonText}>Save Note</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (note && note.trim().length > 0) {
    return (
      <View style={styles.viewContainer}>
        <View style={styles.noteHeader}>
          <Text style={styles.noteLabel}>Your Note:</Text>
          {editable && (
            <TouchableOpacity
              onPress={handleEdit}
              activeOpacity={0.6}
            >
              <Text style={styles.editButton}>✏️ Edit</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.noteContent}>
          <Text style={styles.noteText}>{note}</Text>
        </View>
      </View>
    );
  }

  if (editable) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No notes yet</Text>
        <TouchableOpacity
          style={styles.addNoteButton}
          onPress={handleEdit}
          activeOpacity={0.7}
        >
          <Text style={styles.addNoteButtonText}>+ Add Note</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
};

const useStyles = () => {
  return StyleSheet.create({
    // Editor Mode
    editorContainer: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      backgroundColor: theme.colors.neutral[50],
      borderRadius: theme.borders.radius.md,
    },

    label: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.neutral[700],
      marginBottom: theme.spacing[2],
    },

    textInput: {
      backgroundColor: theme.colors.neutral[0],
      borderWidth: 1,
      borderColor: theme.colors.neutral[300],
      borderRadius: theme.borders.radius.md,
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[800],
      marginBottom: theme.spacing[2],
      minHeight: 100,
    },

    characterCount: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.neutral[500],
      textAlign: 'right',
      marginBottom: theme.spacing[3],
    },

    buttonContainer: {
      flexDirection: 'row',
      gap: theme.spacing[2],
    },

    button: {
      flex: 1,
      paddingVertical: theme.spacing[2.5],
      borderRadius: theme.borders.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    cancelButton: {
      backgroundColor: theme.colors.neutral[200],
    },

    cancelButtonText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.neutral[700],
    },

    saveButton: {
      backgroundColor: theme.colors.primary[500],
    },

    saveButtonDisabled: {
      opacity: 0.5,
    },

    saveButtonText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: '#FFFFFF',
    },

    // View Mode
    viewContainer: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      backgroundColor: theme.colors.primary[50],
      borderRadius: theme.borders.radius.md,
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.primary[400],
    },

    noteHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing[2],
    },

    noteLabel: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.primary[600],
    },

    editButton: {
      fontSize: 16,
      padding: theme.spacing[1],
    },

    noteContent: {
      backgroundColor: theme.colors.neutral[0],
      borderRadius: theme.borders.radius.sm,
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
    },

    noteText: {
      fontSize: theme.typography.fontSize.base,
      color: theme.colors.neutral[800],
      lineHeight: 22,
      fontStyle: 'italic',
    },

    // Empty State
    emptyContainer: {
      paddingHorizontal: theme.spacing[4],
      paddingVertical: theme.spacing[3],
      backgroundColor: theme.colors.neutral[50],
      borderRadius: theme.borders.radius.md,
      alignItems: 'center',
      gap: theme.spacing[2],
    },

    emptyText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[500],
      fontStyle: 'italic',
    },

    addNoteButton: {
      paddingHorizontal: theme.spacing[3],
      paddingVertical: theme.spacing[2],
      backgroundColor: theme.colors.primary[100],
      borderRadius: theme.borders.radius.md,
      borderWidth: 1,
      borderColor: theme.colors.primary[300],
    },

    addNoteButtonText: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.primary[600],
    },
  });
};

export default NotesEditor;
