/**
 * Neurolingo Color Theme
 * Based on modern purple/violet design system
 * Optimized for both web and mobile platforms
 */

export const colors = {
  // Primary Colors - Purple/Violet Gradient
  primary: {
    50: '#F3F0FF',
    100: '#E9DEFF',
    200: '#D8BFFF',
    300: '#B399FF',
    400: '#8B6BFF',
    500: '#6B5FFF', // Main brand color
    600: '#5A4FD9',
    700: '#4A41B3',
    800: '#3A338C',
    900: '#2A2566',
  },

  // Secondary Colors - Complementary
  secondary: {
    50: '#F0F5FF',
    100: '#E0EBFF',
    200: '#B3D9FF',
    300: '#7BB8FF',
    400: '#4A96FF',
    500: '#2563EB', // Secondary accent
    600: '#1D4ED8',
    700: '#1E40AF',
    800: '#1E3A8A',
    900: '#172554',
  },

  // Success Colors
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBEF63',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#145231',
  },

  // Warning Colors
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
  },

  // Error Colors
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
  },

  // Neutral/Gray Colors
  neutral: {
    0: '#FFFFFF',
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Semantic Colors
  semantic: {
    background: '#FFFFFF',
    backgroundSecondary: '#F9FAFB',
    backgroundTertiary: '#F3F4F6',
    surface: '#FFFFFF',
    surfaceLight: '#F9FAFB',
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    text: '#111827',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    divider: '#E5E7EB',
  },

  // Gradient Colors
  gradients: {
    primaryGradient: ['#6B5FFF', '#7B68EE', '#6366F1'],
    purpleToBlue: ['#6B5FFF', '#2563EB'],
    purpleToGreen: ['#6B5FFF', '#10B981'],
    warmGradient: ['#F59E0B', '#EC4899'],
  },

  // Overlay Colors (with transparency)
  overlay: {
    dark25: 'rgba(0, 0, 0, 0.25)',
    dark50: 'rgba(0, 0, 0, 0.5)',
    dark75: 'rgba(0, 0, 0, 0.75)',
    light25: 'rgba(255, 255, 255, 0.25)',
    light50: 'rgba(255, 255, 255, 0.5)',
    light75: 'rgba(255, 255, 255, 0.75)',
  },
};

/**
 * Light Mode Theme
 */
export const lightTheme = {
  colors: colors,
  background: colors.neutral[0],
  backgroundSecondary: colors.neutral[50],
  text: colors.neutral[900],
  textSecondary: colors.neutral[600],
  border: colors.neutral[200],
  primary: colors.primary[500],
  success: colors.success[500],
  error: colors.error[500],
  warning: colors.warning[500],
};

/**
 * Dark Mode Theme (Future implementation)
 */
export const darkTheme = {
  colors: colors,
  background: colors.neutral[900],
  backgroundSecondary: colors.neutral[800],
  text: colors.neutral[50],
  textSecondary: colors.neutral[400],
  border: colors.neutral[700],
  primary: colors.primary[400],
  success: colors.success[400],
  error: colors.error[400],
  warning: colors.warning[400],
};

export type ColorVariant = keyof typeof colors;
export type ThemeType = typeof lightTheme;
