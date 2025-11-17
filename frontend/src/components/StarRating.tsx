/**
 * Star Rating Component
 * Interactive 1-5 star rating selector
 */

import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { theme } from '../theme';

interface StarRatingProps {
  rating: number; // Current rating (0-5)
  onRatingChange: (newRating: number) => void;
  size?: 'small' | 'medium' | 'large';
  interactive?: boolean; // Allow user to change rating
  showLabel?: boolean; // Show "1 Star" etc below rating
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  onRatingChange,
  size = 'medium',
  interactive = true,
  showLabel = false,
}) => {
  const styles = useStyles(size);

  const getSizeValue = () => {
    switch (size) {
      case 'small': return 16;
      case 'medium': return 24;
      case 'large': return 32;
    }
  };

  const starSize = getSizeValue();
  const stars = [1, 2, 3, 4, 5];

  const handleStarPress = (starNumber: number) => {
    if (interactive) {
      onRatingChange(starNumber);
    }
  };

  const getRatingLabel = () => {
    if (rating === 0) return 'Not rated';
    if (rating === 1) return '1 Star';
    if (rating === 5) return '5 Stars';
    return `${rating} Stars`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {stars.map((starNumber) => (
          <TouchableOpacity
            key={starNumber}
            onPress={() => handleStarPress(starNumber)}
            disabled={!interactive}
            activeOpacity={interactive ? 0.6 : 1}
            style={styles.starButton}
          >
            <Text
              style={[
                styles.star,
                starNumber <= rating && styles.starFilled,
              ]}
            >
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {showLabel && (
        <Text style={styles.label}>
          {getRatingLabel()}
        </Text>
      )}
    </View>
  );
};

const useStyles = (size: 'small' | 'medium' | 'large') => {
  const sizeConfig = {
    small: { starSize: 16, gap: 2 },
    medium: { starSize: 24, gap: 4 },
    large: { starSize: 32, gap: 6 },
  };

  const config = sizeConfig[size];

  return StyleSheet.create({
    container: {
      alignItems: 'center',
      gap: theme.spacing[2],
    },

    starsContainer: {
      flexDirection: 'row',
      gap: config.gap,
    },

    starButton: {
      padding: 4,
    },

    star: {
      fontSize: config.starSize,
      color: theme.colors.neutral[300],
    },

    starFilled: {
      color: '#FFD700', // Gold color for filled stars
    },

    label: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral[600],
      fontWeight: '500',
    },
  });
};

export default StarRating;
