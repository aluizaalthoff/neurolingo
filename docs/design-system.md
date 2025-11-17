# Neurolingo Design System

## Overview

Neurolingo uses a consistent design system that works seamlessly across web and mobile platforms. The system is built on a foundation of colors, typography, spacing, and reusable components.

## Color Palette

### Primary Colors (Purple/Violet)
```
#6B5FFF - Main brand color (primary[500])
#7B68EE - Secondary purple
#5A4FD9 - Darker purple (for hover states)
```

### Semantic Colors
- **Background**: #FFFFFF (White)
- **Surface**: #F9FAFB (Light Gray)
- **Border**: #E5E7EB (Gray)
- **Text**: #111827 (Dark Gray)
- **Text Secondary**: #6B7280 (Medium Gray)

### Status Colors
- **Success**: #22C55E (Green)
- **Error**: #EF4444 (Red)
- **Warning**: #F59E0B (Orange)
- **Info**: #2563EB (Blue)

## Typography

### Font Stack
```
Primary: Segoe UI, Roboto, sans-serif
Mono: Menlo, Monaco, monospace
```

### Font Sizes
- **Display**: 48px, 36px
- **Heading**: 32px (H1), 28px (H2), 24px (H3), 20px (H4), 18px (H5), 16px (H6)
- **Body**: 16px, 14px, 12px
- **Label**: 14px, 12px, 11px
- **Caption**: 12px, 11px

### Font Weights
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

### Line Heights
- **Tight**: 1.2 (headings)
- **Normal**: 1.5 (body text)
- **Loose**: 2 (captions)

## Spacing Scale

Based on 8px unit:
```
4px (0.5 units)    - Minimal spacing
8px (1 unit)       - Small gaps
12px (1.5 units)   - Medium gaps
16px (2 units)     - Component padding
24px (3 units)     - Section padding
32px (4 units)     - Large sections
48px (6 units)     - XL sections
```

## Borders & Radius

### Border Radius
```
4px  - Small (buttons, badges)
8px  - Base (inputs, cards)
12px - Medium (cards, modals)
16px - Large (hero sections)
20px - XL (bottom sheets)
```

### Border Colors
- **Default**: #E5E7EB (Light gray)
- **Primary**: #6B5FFF (Purple - focus states)
- **Error**: #EF4444 (Red - error states)

### Shadows
- **Small**: 0 1px 2px rgba(0,0,0, 0.05)
- **Base**: 0 1px 3px rgba(0,0,0, 0.1)
- **Medium**: 0 4px 6px rgba(0,0,0, 0.1)
- **Large**: 0 10px 15px rgba(0,0,0, 0.1)

## Components

### Button Component

**Usage**:
```tsx
import { Button } from '../components';

// Primary button
<Button
  label="Click me"
  onPress={() => handlePress()}
  variant="primary"
  size="base"
/>

// Outline button
<Button
  label="Secondary"
  onPress={() => handlePress()}
  variant="outline"
/>

// Disabled button
<Button
  label="Disabled"
  onPress={() => {}}
  disabled={true}
/>
```

**Variants**:
- `primary` - Solid purple background, white text
- `secondary` - Solid blue background, white text
- `outline` - Transparent background, purple border and text
- `ghost` - Transparent background, purple text
- `danger` - Solid red background, white text

**Sizes**:
- `small` - 32px height, smaller padding
- `base` - 40px height (default), medium padding
- `large` - 48px height, larger padding

**States**:
- Default
- Hover (opacity change)
- Active (visual feedback)
- Disabled (reduced opacity, no interaction)
- Loading (shows loading text)

---

### Card Component

**Usage**:
```tsx
import { Card } from '../components';

// Basic card
<Card>
  <Text>Card content goes here</Text>
</Card>

// Interactive card
<Card
  variant="interactive"
  onPress={() => navigate()}
>
  <Text>Tap me!</Text>
</Card>

// Outlined card
<Card variant="outlined">
  <Text>Bordered card</Text>
</Card>
```

**Variants**:
- `default` - Shadow elevation
- `outlined` - Border only
- `elevated` - Strong shadow
- `interactive` - Light background with border, slightly elevated on press

**Sizes**:
- `small` - 12px padding
- `base` - 16px padding (default)
- `large` - 24px padding

---

### Input Component

**Usage**:
```tsx
import { Input } from '../components';
import { useState } from 'react';

const [text, setText] = useState('');

<Input
  label="Email"
  placeholder="Enter your email"
  value={text}
  onChangeText={setText}
  variant="outlined"
  size="base"
/>

// With error
<Input
  label="Password"
  placeholder="Enter password"
  error="Password must be at least 8 characters"
  variant="outlined"
/>
```

**Variants**:
- `default` - Bottom border only
- `outlined` - Full border (default)

**Sizes**:
- `small` - 32px height
- `base` - 40px height (default)
- `large` - 48px height

**States**:
- Default
- Focused (purple border, subtle shadow)
- Error (red border, error message below)
- Disabled (reduced opacity, not editable)

---

## Responsive Design

### Mobile-First Approach

All components default to mobile sizes and adapt for larger screens.

**Mobile Breakpoints**:
```
xs: 0px       - Extra small (mobile)
sm: 480px     - Small (tablet)
md: 768px     - Medium (small desktop)
lg: 1024px    - Large (desktop)
xl: 1280px    - Extra large (wide desktop)
2xl: 1536px   - 2XL (ultra-wide)
```

### Platform-Specific Adjustments

**Mobile (React Native)**:
- Reduced padding (12px instead of 16px on cards)
- Smaller buttons (40px height for base)
- Touch-optimized hit targets (minimum 44x44px)
- Bottom sheet modals instead of centered dialogs

**Web (React)**:
- Increased padding (16-24px)
- Hover states on buttons and cards
- Centered modals
- Desktop navigation patterns

---

## Usage Examples

### Creating a Screen

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, Card, Input } from '../components';
import { theme } from '../theme';

const MyScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <Card size="base">
        <Text style={styles.cardTitle}>Get Started</Text>
        <Input
          placeholder="Enter your name"
          size="base"
          marginBottom={16}
        />
        <Button
          label="Continue"
          onPress={() => {}}
          fullWidth
        />
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.neutral[0],
    padding: theme.spacing[4],
    gap: theme.spacing[4],
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700',
    color: theme.colors.neutral[900],
  },
  cardTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '600',
    marginBottom: theme.spacing[3],
  },
});

export default MyScreen;
```

---

## Accessibility

- **Color Contrast**: All text meets WCAG AA standards
- **Touch Targets**: Minimum 44x44px for interactive elements
- **Font Sizing**: Respects system font size preferences
- **Semantic HTML/Structure**: Proper nesting and hierarchy

---

## Future Enhancements

1. **Dark Mode**: Complete dark theme implementation
2. **Animation System**: Consistent motion and transitions
3. **Icon System**: Custom icon library (24x24, 32x32, etc.)
4. **Component Library**: Extended components (tabs, dropdowns, etc.)
5. **Token Export**: Design tokens for web export

---

## Resources

- **Theme File**: `frontend/src/theme/index.ts`
- **Components**: `frontend/src/components/`
- **Usage Guide**: See specific component files for detailed examples
