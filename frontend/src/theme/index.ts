/**
 * Neurolingo Theme System
 * Centralized theme configuration for web and mobile
 */

import { colors, lightTheme } from './colors';
import { typography, mobileTypography } from './typography';
import { spacing, spacingPresets, mobileSpacing, webSpacing } from './spacing';
import { borders, borderPresets, borderColors, shadows, mobileBorders } from './borders';

// Responsive breakpoints
const breakpoints = {
  xs: 0,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/**
 * Unified Theme Configuration
 * Use this for consistent theming across the app
 */
export const theme = {
  colors,
  lightTheme,
  typography,
  spacing: spacing as Record<string | number, number>,
  borders: borders,
  borderPresets,
  breakpoints,

  // Helper function to get platform-specific values
  getPlatformConfig: (platform: 'web' | 'mobile') => {
    if (platform === 'mobile') {
      return {
        typography: mobileTypography,
        spacing: mobileSpacing,
        borders: mobileBorders,
      };
    }
    return {
      typography,
      spacing: webSpacing,
      borders: borderPresets,
    };
  },

  // Helper function for responsive values
  responsive: {
    padding: (mobile: number, tablet: number, desktop: number) => ({
      mobile: mobile,
      tablet: tablet,
      desktop: desktop,
    }),
    fontSize: (mobile: number, tablet: number, desktop: number) => ({
      mobile: mobile,
      tablet: tablet,
      desktop: desktop,
    }),
  },
};

/**
 * Theme Provider Type
 */
export type Theme = typeof theme;

/**
 * Platform-specific theme type
 */
export interface PlatformTheme {
  typography: typeof typography;
  spacing: Record<string, any>;
  borders: typeof borderPresets;
}

// Export individual theme values for direct imports
export {
  colors,
  lightTheme,
  typography,
  mobileTypography,
  spacing,
  spacingPresets,
  mobileSpacing,
  webSpacing,
  borders,
  borderPresets,
  borderColors,
  shadows,
  mobileBorders,
  breakpoints,
};
