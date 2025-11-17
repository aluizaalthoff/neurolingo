/**
 * Card Component
 * Container for grouped content with consistent styling
 */

import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  Platform,
} from 'react-native';
import { theme } from '../theme';

type CardVariant = 'default' | 'outlined' | 'elevated' | 'interactive';
type CardSize = 'small' | 'base' | 'large';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  size?: CardSize;
  onPress?: () => void;
  style?: ViewStyle;
  testID?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  size = 'base',
  onPress,
  style,
  testID,
}) => {
  const styles = useCardStyles();
  const Wrapper = onPress ? TouchableOpacity : View;

  const cardStyle: ViewStyle[] = [
    styles.card,
    styles[`card_${variant}`],
    styles[`card_${size}`],
    style,
  ];

  return (
    <Wrapper
      // @ts-ignore - TouchableOpacity might be used
      style={cardStyle}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.95}
      testID={testID}
    >
      {children}
    </Wrapper>
  );
};

const useCardStyles = () => {
  return StyleSheet.create({
    // Base card styles
    card: {
      borderRadius: theme.borders.card.base,
      backgroundColor: theme.colors.neutral[0],
      overflow: 'hidden',
    },

    // Variants
    card_default: {
      backgroundColor: theme.colors.neutral[0],
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: {
          elevation: 2,
        },
      }),
    },

    card_outlined: {
      backgroundColor: theme.colors.neutral[0],
      borderWidth: 1,
      borderColor: theme.colors.neutral[200],
    },

    card_elevated: {
      backgroundColor: theme.colors.neutral[0],
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
        },
        android: {
          elevation: 8,
        },
      }),
    },

    card_interactive: {
      backgroundColor: theme.colors.neutral[50],
      borderWidth: 1,
      borderColor: theme.colors.neutral[200],
    },

    // Sizes - Padding
    card_small: {
      padding: theme.spacing[3],
    },
    card_base: {
      padding: theme.spacing[4],
    },
    card_large: {
      padding: theme.spacing[6],
    },
  });
};

// Import TouchableOpacity for interactive cards
import { TouchableOpacity } from 'react-native';

export default Card;
export type { CardVariant, CardSize, CardProps };
