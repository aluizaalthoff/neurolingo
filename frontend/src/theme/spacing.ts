/**
 * Neurolingo Spacing System
 * Consistent spacing scale for both web and mobile
 */

export const spacing = {
  // Base spacing unit (8px)
  base: 8,

  // Spacing scale
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384,
};

// Preset spacing combinations
export const spacingPresets = {
  // Container padding
  container: {
    xs: spacing[3],     // 12px mobile
    sm: spacing[4],     // 16px
    md: spacing[6],     // 24px
    lg: spacing[8],     // 32px
    xl: spacing[12],    // 48px
  },

  // Component padding
  component: {
    // Button padding
    button: {
      small: { x: spacing[3], y: spacing[2] },      // 12x8
      base: { x: spacing[4], y: spacing[2] },       // 16x8
      large: { x: spacing[6], y: spacing[3] },      // 24x12
    },

    // Card padding
    card: {
      small: spacing[3],    // 12px
      base: spacing[4],     // 16px
      large: spacing[6],    // 24px
    },

    // Input padding
    input: {
      height: spacing[5],              // 40px
      padding: { x: spacing[4], y: spacing[3] },  // 16x12
    },
  },

  // Gap between items
  gap: {
    xs: spacing[2],   // 8px
    sm: spacing[3],   // 12px
    md: spacing[4],   // 16px
    lg: spacing[6],   // 24px
    xl: spacing[8],   // 32px
  },

  // Margins
  margin: {
    small: spacing[2],    // 8px
    base: spacing[4],     // 16px
    medium: spacing[6],   // 24px
    large: spacing[8],    // 32px
    xlarge: spacing[12],  // 48px
  },

  // Section margins
  section: {
    top: spacing[8],      // 32px
    bottom: spacing[8],   // 32px
  },

  // Header spacing
  header: {
    height: spacing[14],  // 56px (mobile)
    padding: spacing[4],  // 16px
  },

  // Bottom tab spacing
  tabs: {
    height: spacing[16],  // 64px (mobile)
  },
};

// Mobile-specific spacing adjustments
export const mobileSpacing = {
  // Reduce spacing on small screens
  container: {
    xs: spacing[3],     // 12px
    sm: spacing[4],     // 16px
    md: spacing[4],     // 16px (reduced from 24px)
    lg: spacing[6],     // 24px (reduced from 32px)
  },

  component: {
    card: {
      small: spacing[3],  // 12px
      base: spacing[4],   // 16px
      large: spacing[4],  // 16px (reduced from 24px)
    },
  },

  // More compact gaps on mobile
  gap: {
    xs: spacing[2],   // 8px
    sm: spacing[2],   // 8px (reduced from 12px)
    md: spacing[3],   // 12px (reduced from 16px)
    lg: spacing[4],   // 16px (reduced from 24px)
  },
};

// Web-specific spacing adjustments
export const webSpacing = {
  container: {
    xs: spacing[4],     // 16px
    sm: spacing[6],     // 24px
    md: spacing[8],     // 32px
    lg: spacing[12],    // 48px
    xl: spacing[16],    // 64px
  },

  // Larger gaps for desktop
  gap: {
    xs: spacing[3],   // 12px
    sm: spacing[4],   // 16px
    md: spacing[6],   // 24px
    lg: spacing[8],   // 32px
    xl: spacing[12],  // 48px
  },
};

export type SpacingValue = keyof typeof spacing;
