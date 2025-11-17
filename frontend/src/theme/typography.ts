/**
 * Neurolingo Typography System
 * Responsive typography for web and mobile platforms
 */

export const typography = {
  // Font Family
  fontFamily: {
    primary: 'Segoe UI, Roboto, sans-serif',
    mono: 'Menlo, Monaco, monospace',
  },

  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
    '6xl': 48,
  },

  // Font Weights
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Letter Spacing
  letterSpacing: {
    tighter: -0.02,
    tight: -0.01,
    normal: 0,
    wide: 0.025,
    wider: 0.05,
    widest: 0.1,
  },

  // Preset Typography Styles
  presets: {
    // Display Styles
    display: {
      xl: {
        fontSize: 48,
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: -0.02,
      },
      lg: {
        fontSize: 36,
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: -0.02,
      },
    },

    // Heading Styles
    heading: {
      h1: {
        fontSize: 32,
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: -0.01,
      },
      h2: {
        fontSize: 28,
        fontWeight: 700,
        lineHeight: 1.375,
        letterSpacing: -0.01,
      },
      h3: {
        fontSize: 24,
        fontWeight: 600,
        lineHeight: 1.375,
        letterSpacing: 0,
      },
      h4: {
        fontSize: 20,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      h5: {
        fontSize: 18,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      h6: {
        fontSize: 16,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
    },

    // Body Text Styles
    body: {
      large: {
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 1.625,
        letterSpacing: 0,
      },
      base: {
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      small: {
        fontSize: 14,
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      xs: {
        fontSize: 12,
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
    },

    // Label Styles
    label: {
      large: {
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0.025,
      },
      base: {
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0.025,
      },
      small: {
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1.375,
        letterSpacing: 0.025,
      },
    },

    // Button Text Styles
    button: {
      large: {
        fontSize: 16,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      base: {
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      small: {
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
    },

    // Caption Styles
    caption: {
      base: {
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.5,
        letterSpacing: 0,
      },
      small: {
        fontSize: 11,
        fontWeight: 500,
        lineHeight: 1.375,
        letterSpacing: 0.01,
      },
    },
  },
};

// Mobile-specific typography adjustments
export const mobileTypography = {
  // Reduce sizes for mobile screens
  fontSize: {
    xs: 11,
    sm: 13,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 28,
    '5xl': 32,
    '6xl': 40,
  },

  // Increase line height for readability on small screens
  lineHeight: {
    tight: 1.25,
    snug: 1.4,
    normal: 1.55,
    relaxed: 1.7,
    loose: 2.1,
  },

  presets: {
    heading: {
      h1: {
        fontSize: 24,
        fontWeight: 700,
        lineHeight: 1.25,
      },
      h2: {
        fontSize: 20,
        fontWeight: 700,
        lineHeight: 1.4,
      },
      h3: {
        fontSize: 18,
        fontWeight: 600,
        lineHeight: 1.4,
      },
    },
    body: {
      base: {
        fontSize: 14,
        fontWeight: 400,
        lineHeight: 1.55,
      },
    },
  },
};

export type FontSize = keyof typeof typography.fontSize;
export type FontWeight = keyof typeof typography.fontWeight;
export type LineHeight = keyof typeof typography.lineHeight;
