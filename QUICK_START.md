# Neurolingo Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 2. Understanding the Project

The project is organized into three main areas:

**Frontend** (`frontend/src/`):
- `components/` - Reusable UI components (Button, Card, Input)
- `screens/` - Full-screen views (HomeScreen, etc)
- `theme/` - Design system (colors, typography, spacing, borders)
- `types/` - TypeScript types for the entire app

**Backend** (`backend/`):
- `functions/` - Cloud Functions for AI integration
- `firebaseConfig/` - Firebase configuration

**Documentation** (`docs/`):
- `design-system.md` - UI design guidelines
- `architecture.md` - System architecture
- `database-schema.md` - Firestore structure
- `api-design.md` - API endpoints

### 3. Using the Component System

#### Button Example

```tsx
import { Button } from '../components';

export function MyComponent() {
  return (
    <Button
      label="Click Me"
      onPress={() => console.log('Clicked!')}
      variant="primary"
      size="base"
      fullWidth
    />
  );
}
```

**Variants**: `primary`, `secondary`, `outline`, `ghost`, `danger`
**Sizes**: `small`, `base`, `large`

#### Card Example

```tsx
import { Card } from '../components';

export function MyComponent() {
  return (
    <Card variant="elevated" onPress={() => navigate()}>
      <Text>Card Content</Text>
    </Card>
  );
}
```

**Variants**: `default`, `outlined`, `elevated`, `interactive`

#### Input Example

```tsx
import { Input } from '../components';
import { useState } from 'react';

export function MyComponent() {
  const [value, setValue] = useState('');

  return (
    <Input
      label="Email"
      placeholder="Enter email"
      value={value}
      onChangeText={setValue}
      error={error && "Invalid email"}
    />
  );
}
```

### 4. Using the Theme System

```tsx
import { theme } from '../theme';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing[4],           // 16px
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borders.radius.md,  // 12px
  },
  text: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.neutral[900],
  },
});
```

**Available Theme Values**:
- `theme.colors` - Color palette
- `theme.spacing` - Spacing scale (0-96)
- `theme.typography.fontSize` - Font sizes
- `theme.typography.fontWeight` - Font weights
- `theme.borders.radius` - Border radius values
- `theme.shadows` - Shadow presets

### 5. Creating a New Screen

```tsx
import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  SafeAreaView,
} from 'react-native';
import { Button, Card, Input } from '../components';
import { theme } from '../theme';

const MyScreen: React.FC = () => {
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Screen</Text>

        <Card>
          <Text>Card content</Text>
        </Card>

        <Button
          label="Action"
          onPress={() => {}}
          fullWidth
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.neutral[0],
    },
    content: {
      padding: theme.spacing[4],
      gap: theme.spacing[4],
    },
    title: {
      fontSize: theme.typography.fontSize['2xl'],
      fontWeight: '700',
      color: theme.colors.neutral[900],
    },
  });
};

export default MyScreen;
```

### 6. Understanding Types

All major data types are defined in `frontend/src/types/index.ts`:

```tsx
import {
  Document,
  Word,
  Exercise,
  User,
  LearningStats,
} from '../types';

// Example usage
const myDocument: Document = {
  id: '123',
  userId: 'user123',
  title: 'Great Gatsby',
  language: 'English',
  // ... other properties
};
```

### 7. Project Roadmap

**Current Status**: Foundation Complete ✅

**Next Steps (Week 1-2)**:
- [ ] PDF Viewer component
- [ ] Text extraction from PDF
- [ ] Word detection system
- [ ] Underline UI

**Future Phases**:
- Week 3: Tap interaction + AI popup
- Week 4: Notes + rating system
- Week 5: State persistence
- Week 6-7: Sentence exercise (PRIORITY)
- Week 8: AI evaluation
- Week 9-10: Other exercises
- Week 11: Spaced repetition
- Week 12: Subscription + polish

### 8. File Organization Best Practices

When adding new features:

1. **New Component**:
   ```
   frontend/src/components/NewComponent.tsx
   -> Export from frontend/src/components/index.ts
   ```

2. **New Screen**:
   ```
   frontend/src/screens/NewScreen.tsx
   -> Import and use in navigation
   ```

3. **New Utilities/Services**:
   ```
   frontend/src/services/myService.ts
   -> Import where needed
   ```

4. **New Types**:
   ```
   -> Add to frontend/src/types/index.ts
   ```

### 9. Git Workflow

```bash
# Create feature branch
git checkout -b feature/pdf-viewer

# Make changes
# ... edit files ...

# Commit changes
git add .
git commit -m "Implement PDF viewer

- Added PDF rendering
- Text extraction
- Page navigation"

# Push when ready
git push origin feature/pdf-viewer

# Create pull request
```

### 10. Useful Commands

```bash
# Run app (iOS)
npm run ios

# Run app (Android)
npm run android

# Run tests
npm test

# Type check
npx tsc --noEmit

# Format code
npx prettier --write .

# Lint
npm run lint
```

---

## 📚 Documentation Reference

| Document | Purpose |
|----------|---------|
| `README.md` | Project overview |
| `SETUP.md` | Installation & setup |
| `PROGRESS.md` | Development progress |
| `docs/design-system.md` | UI components guide |
| `docs/architecture.md` | System architecture |
| `docs/database-schema.md` | Data structure |
| `docs/api-design.md` | API endpoints |

---

## 🎨 Design System at a Glance

**Primary Color**: Purple (`#6B5FFF`)
**Typography**: Segoe UI, Roboto
**Spacing Unit**: 8px
**Border Radius**: 8px (default), 12px (medium), 16px (large)

---

## 💡 Tips & Tricks

### Responsive Padding
```tsx
padding: theme.spacing[4],  // 16px
marginBottom: theme.spacing[6],  // 24px
gap: theme.spacing[3],  // 12px
```

### Color Variants
```tsx
// Use color scales
color: theme.colors.primary[500],     // Medium purple
backgroundColor: theme.colors.primary[50],  // Light purple
borderColor: theme.colors.error[500],  // Error red
```

### Consistent Shadows
```tsx
// iOS shadow
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.1,
shadowRadius: 3,

// Android elevation
elevation: 3,

// Or use preset
...theme.shadows.md
```

### Platform-Specific Styling
```tsx
import { Platform } from 'react-native';

...Platform.select({
  ios: { paddingTop: 10 },
  android: { paddingTop: 15 },
})
```

---

## 🔗 Next Steps

1. **Read** `PROGRESS.md` for detailed development status
2. **Review** `docs/design-system.md` for UI guidelines
3. **Check** `docs/architecture.md` for system design
4. **Start coding** with Week 1-2 tasks!

---

## ❓ Common Questions

**Q: Where do I add a new component?**
A: Create it in `frontend/src/components/`, then export from `index.ts`

**Q: How do I use the theme colors?**
A: Import `theme` from `src/theme` and use `theme.colors.primary[500]`, etc.

**Q: Where do I define new types?**
A: Add them to `frontend/src/types/index.ts`

**Q: How do I create a new screen?**
A: Create in `frontend/src/screens/`, use existing components and theme

**Q: How do I test locally?**
A: Run `npm run ios` or `npm run android` from the frontend folder

---

Good luck with development! 🚀

