/**
 * Button Component
 * Versatile button for web and mobile with multiple variants
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { theme } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'small' | 'base' | 'large';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'base',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
  testID,
}) => {
  const styles = useButtonStyles();

  const buttonStyle: (ViewStyle | undefined)[] = [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    ...(disabled ? [styles.buttonDisabled] : []),
    ...(fullWidth ? [styles.buttonFullWidth] : []),
    style,
  ];

  const textStyle: (TextStyle | undefined)[] = [
    styles.text,
    styles[`text_${variant}`],
    styles[`text_${size}`],
    ...(disabled ? [styles.textDisabled] : []),
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      testID={testID}
    >
      {icon && <>{icon}</> }
      <Text style={textStyle}>{loading ? 'Loading...' : label}</Text>
    </TouchableOpacity>
  );
};

const useButtonStyles = () => {
  return StyleSheet.create({
    // Base button styles
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.borders.button.base,
      gap: 8,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
        },
        android: {
          elevation: 3,
        },
      }),
    },

    // Variants
    button_primary: {
      backgroundColor: theme.colors.primary[500],
    },
    button_secondary: {
      backgroundColor: theme.colors.secondary[500],
    },
    button_outline: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.colors.primary[500],
    },
    button_ghost: {
      backgroundColor: 'transparent',
    },
    button_danger: {
      backgroundColor: theme.colors.error[500],
    },

    // Sizes - Padding
    button_small: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
      minHeight: 32,
    },
    button_base: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[4],
      minHeight: 40,
    },
    button_large: {
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[6],
      minHeight: 48,
    },

    // Text styles
    text: {
      fontWeight: '600',
      fontFamily: theme.typography.fontFamily.primary,
    },
    text_primary: {
      color: '#FFFFFF',
    },
    text_secondary: {
      color: '#FFFFFF',
    },
    text_outline: {
      color: theme.colors.primary[500],
    },
    text_ghost: {
      color: theme.colors.primary[500],
    },
    text_danger: {
      color: '#FFFFFF',
    },

    // Text sizes
    text_small: {
      fontSize: theme.typography.fontSize.sm,
    },
    text_base: {
      fontSize: theme.typography.fontSize.base,
    },
    text_large: {
      fontSize: theme.typography.fontSize.lg,
    },

    // Disabled state
    buttonDisabled: {
      opacity: 0.5,
    },
    textDisabled: {
      opacity: 0.6,
    },

    // Full width
    buttonFullWidth: {
      alignSelf: 'stretch',
    },
  });
};

export default Button;
export type { ButtonVariant, ButtonSize, ButtonProps };
