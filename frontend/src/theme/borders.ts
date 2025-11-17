/**
 * Neurolingo Border System
 * Consistent border radius and styles for components
 */

export const borders = {
  // Border Radius
  radius: {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    full: 9999,
  },

  // Border Width
  width: {
    none: 0,
    default: 1,
    sm: 0.5,
    md: 2,
    lg: 3,
  },

  // Border Styles
  style: {
    solid: 'solid' as const,
    dashed: 'dashed' as const,
    dotted: 'dotted' as const,
    double: 'double' as const,
  },
};

// Component-specific border radius presets
export const borderPresets = {
  // Button radius
  button: {
    small: borders.radius.sm,       // 4px
    base: borders.radius.md,        // 12px
    large: borders.radius.md,       // 12px
    pill: borders.radius.full,      // 9999px
  },

  // Card radius
  card: {
    small: borders.radius.md,       // 12px
    base: borders.radius.lg,        // 16px
    large: borders.radius.lg,       // 16px
  },

  // Input radius
  input: {
    default: borders.radius.base,   // 8px
    large: borders.radius.md,       // 12px
  },

  // Modal/Dialog radius
  modal: {
    top: borders.radius.xl,         // 20px (top corners)
    full: borders.radius.lg,        // 16px (all corners)
  },

  // Avatar radius
  avatar: {
    small: borders.radius.sm,       // 4px
    base: borders.radius.base,      // 8px
    large: borders.radius.md,       // 12px
    full: borders.radius.full,      // Circle
  },

  // Badge radius
  badge: {
    default: borders.radius.sm,     // 4px
    pill: borders.radius.full,      // Full circle
  },

  // Divider radius
  divider: {
    default: borders.radius.none,   // 0px
  },

  // Sheet (bottom sheet) radius
  sheet: {
    top: borders.radius.xl,         // 20px
  },

  // Tooltip radius
  tooltip: {
    default: borders.radius.base,   // 8px
  },

  // Tag/Chip radius
  tag: {
    default: borders.radius.sm,     // 4px
    medium: borders.radius.base,    // 8px
    large: borders.radius.md,       // 12px
  },
};

// Border color presets
export const borderColors = {
  default: '#E5E7EB',           // Light gray
  light: '#F3F4F6',             // Very light gray
  dark: '#D1D5DB',              // Darker gray
  primary: '#6B5FFF',           // Purple (Neurolingo primary)
  success: '#22C55E',           // Green
  error: '#EF4444',             // Red
  warning: '#F59E0B',           // Orange
  info: '#2563EB',              // Blue
  transparent: 'transparent',
};

// Shadow presets (for elevation)
export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  none: 'none',
};

// Mobile-specific border adjustments
export const mobileBorders = {
  radius: {
    button: borders.radius.base,    // 8px (smaller on mobile)
    card: borders.radius.base,      // 8px (smaller on mobile)
    input: borders.radius.base,     // 8px
  },
};

export type BorderRadiusSize = keyof typeof borders.radius;
export type BorderColor = keyof typeof borderColors;
export type ShadowSize = keyof typeof shadows;
