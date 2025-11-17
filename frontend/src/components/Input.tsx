/**
 * Input Component
 * Text input field with consistent styling for web and mobile
 */

import React, { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  ViewStyle,
  TextInputProps,
  Platform,
} from 'react-native';
import { theme } from '../theme';

interface InputProps extends TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string;
  disabled?: boolean;
  variant?: 'default' | 'outlined';
  size?: 'small' | 'base' | 'large';
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  testID?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder = 'Enter text...',
  value,
  onChangeText,
  error,
  disabled = false,
  variant = 'outlined',
  size = 'base',
  icon,
  containerStyle,
  testID,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const styles = useInputStyles();

  const containerViewStyle: ViewStyle[] = [
    styles.container,
    containerStyle,
  ];

  const inputContainerStyle: ViewStyle[] = [
    styles.inputContainer,
    styles[`inputContainer_${variant}`],
    styles[`inputContainer_${size}`],
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
    disabled && styles.inputContainerDisabled,
  ];

  const inputStyle = [
    styles.input,
    styles[`input_${size}`],
  ];

  return (
    <View style={containerViewStyle}>
      {label && (
        <Text style={styles.label}>{label}</Text>
      )}
      <View style={inputContainerStyle}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          style={[inputStyle, icon && styles.inputWithIcon]}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.neutral[400]}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          testID={testID}
          {...props}
        />
      </View>
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
  );
};

const useInputStyles = () => {
  return StyleSheet.create({
    container: {
      width: '100%',
    },

    label: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: '600',
      color: theme.colors.neutral[900],
      marginBottom: theme.spacing[2],
      fontFamily: theme.typography.fontFamily.primary,
    },

    // Input container
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: theme.borders.radius.base,
      backgroundColor: theme.colors.neutral[0],
      ...Platform.select({
        ios: {
          borderWidth: 1,
        },
        android: {
          borderWidth: 1,
        },
      }),
    },

    inputContainer_outlined: {
      borderColor: theme.colors.neutral[300],
      borderWidth: 1,
    },

    inputContainer_default: {
      borderBottomWidth: 2,
      borderBottomColor: theme.colors.neutral[300],
      borderRadius: 0,
    },

    inputContainerFocused: {
      borderColor: theme.colors.primary[500],
      ...Platform.select({
        ios: {
          shadowColor: theme.colors.primary[500],
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        android: {
          elevation: 3,
        },
      }),
    },

    inputContainerError: {
      borderColor: theme.colors.error[500],
    },

    inputContainerDisabled: {
      backgroundColor: theme.colors.neutral[100],
      opacity: 0.6,
    },

    // Sizes
    inputContainer_small: {
      paddingVertical: theme.spacing[1],
      paddingHorizontal: theme.spacing[3],
      minHeight: 32,
    },
    inputContainer_base: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[4],
      minHeight: 40,
    },
    inputContainer_large: {
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[4],
      minHeight: 48,
    },

    // Input text
    input: {
      flex: 1,
      color: theme.colors.neutral[900],
      fontFamily: theme.typography.fontFamily.primary,
    },

    input_small: {
      fontSize: theme.typography.fontSize.sm,
    },
    input_base: {
      fontSize: theme.typography.fontSize.base,
    },
    input_large: {
      fontSize: theme.typography.fontSize.lg,
    },

    inputWithIcon: {
      marginLeft: theme.spacing[2],
    },

    iconContainer: {
      paddingHorizontal: theme.spacing[2],
      justifyContent: 'center',
      alignItems: 'center',
    },

    errorText: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.error[500],
      marginTop: theme.spacing[1],
      fontWeight: '500',
      fontFamily: theme.typography.fontFamily.primary,
    },
  });
};

import { Text } from 'react-native';

export default Input;
export type { InputProps };
