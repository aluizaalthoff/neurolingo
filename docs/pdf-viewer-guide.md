# PDF Viewer Implementation Guide

## Overview

The PDF Viewer is the core feature of Neurolingo, allowing users to:
1. Load and display PDF documents
2. Select and underline unknown words
3. View statistics about words on each page
4. Navigate between pages
5. Highlight and track words for learning

## Architecture

### Components & Modules

```
PDFViewerScreen (Main Screen)
├── PDF Service (Backend)
├── Highlight Store (State Management)
└── PDF Page Renderer (Component)
```

## Services

### PDFService (`src/services/pdfService.ts`)

Handles all PDF operations using PDF.js.

**Key Methods:**

```typescript
// Load PDF
await pdfService.loadPDF(url);
await pdfService.loadPDFFromFile(filePath);

// Get pages
pdfService.getPages(): PDFPage[]
pdfService.getPage(pageNumber): PDFPage

// Get text
pdfService.getAllText(): string
pdfService.getPageCount(): number

// Find words
pdfService.findWords(searchTerm): ExtractedWord[]
pdfService.getWordsByPage(pageNumber): ExtractedWord[]
pdfService.getWordAtIndex(charIndex): ExtractedWord

// Context
pdfService.getContextAroundWord(wordIndex, wordsAround): string
pdfService.getTextRange(startIndex, endIndex): string

// Cleanup
pdfService.clear(): void
```

**Usage Example:**

```typescript
import { pdfService } from '../services';

// Load PDF
await pdfService.loadPDF('https://example.com/document.pdf');

// Get all pages
const pages = pdfService.getPages();

// Find all occurrences of a word
const results = pdfService.findWords('learning');

// Get context around a word
const context = pdfService.getContextAroundWord(5, 3);
```

## State Management

### HighlightStore (`src/store/highlightStore.ts`)

Zustand store managing word highlights and underlines.

**State:**

```typescript
interface HighlightState {
  highlights: Highlight[];
  selectedHighlight: Highlight | null;
  searchQuery: string;
  filterByPage: number | null;
  filterByState: 'underlined' | 'learning' | 'known' | null;
}
```

**Highlight Object:**

```typescript
interface Highlight {
  id: string;
  wordText: string;
  pageNumber: number;
  charIndex: number;
  color: 'yellow' | 'green' | 'blue' | 'purple';
  createdAt: Date;
  wordState: 'underlined' | 'learning' | 'known';
  wordId?: string;
}
```

**Usage Example:**

```typescript
import { useHighlightStore } from '../store';

const MyComponent = () => {
  // Get store actions
  const addHighlight = useHighlightStore(state => state.addHighlight);
  const highlights = useHighlightStore(state => state.highlights);
  const removeHighlight = useHighlightStore(state => state.removeHighlight);

  const handleSelectWord = (word, page, index) => {
    const highlight = {
      id: `${page}-${index}`,
      wordText: word,
      pageNumber: page,
      charIndex: index,
      color: 'yellow',
      createdAt: new Date(),
      wordState: 'underlined',
    };
    addHighlight(highlight);
  };

  return <View>{/* UI */}</View>;
};
```

**Available Actions:**

```typescript
// Add/Remove/Update
addHighlight(highlight)
removeHighlight(id)
updateHighlight(id, updates)
getHighlightById(id)

// Filtering
getHighlightsByPage(pageNumber)
getHighlightsByState(state)

// Selection
selectHighlight(id)
deselectHighlight()
toggleHighlight(id)

// Batch Operations
clearAllHighlights()
clearPageHighlights(pageNumber)
updateHighlightState(id, newState)

// Filtering & Statistics
setSearchQuery(query)
setPageFilter(pageNumber)
setStateFilter(state)
getFilteredHighlights()
getStatistics()
```

## Utilities

### Word Detection (`src/utils/wordDetection.ts`)

Utility functions for word analysis and learning list generation.

**Key Functions:**

```typescript
// Extract and analyze words
extractWords(text): string[]
getWordFrequency(text): Map<string, number>
getWordStats(text): WordStats[]

// Learning prioritization
getPriorityWords(text, minLength, maxLength): WordStats[]
isCommonWord(word): boolean

// Context and analysis
getContextWords(text, targetWord, contextSize): string
findWordOccurrences(text, searchWord): WordOccurrence[]

// Difficulty calculation
estimateDifficulty(text): number
calculateDifficulty(word, frequency): Difficulty
countSyllables(word): number

// Learning lists
createLearningList(text, limit): WordLearningList[]
groupByDifficulty(text): Map<Difficulty, string[]>

// Highlighting
highlightWords(text, wordsToHighlight): string
```

**Usage Example:**

```typescript
import {
  getPriorityWords,
  createLearningList,
  Difficulty
} from '../utils';

const text = pdfService.getAllText();

// Get words to learn (uncommon, 3-15 chars)
const learningWords = getPriorityWords(text);

// Create prioritized list
const learningList = createLearningList(text, 20);

// Group by difficulty
const byDifficulty = groupByDifficulty(text);
console.log(byDifficulty.get(Difficulty.HARD));
```

## PDFViewerScreen

The main screen component that ties everything together.

**Props:**

```typescript
interface PDFViewerScreenProps {
  documentId: string;
  documentTitle: string;
  documentUrl: string;
}
```

**Features:**

1. **Header**: Shows document title and current page
2. **PDF Content**: Displays pages with word buttons
3. **Floating Toolbar**: Navigation and statistics
4. **Word Selection**: Tap words to highlight
5. **Loading State**: Loading indicator while parsing PDF

**UI Elements:**

- **Word Button**: Each word is a tappable button
  - Default: Light background
  - Highlighted: Yellow background + purple border
- **Toolbar**: Float at bottom with:
  - Previous/Next page buttons
  - Word count on current page
  - Collapsible toggle
- **Header**: Fixed top showing title and page info

## Styling & Design

### Colors

- **Yellow Highlight**: `#FFEB3B` for underlined words
- **Purple Border**: `theme.colors.primary[500]` for emphasis
- **Toolbar**: Purple background with white text

### Responsive Design

- **Mobile First**: Optimized for touch interaction
- **Flexible Layout**: Wrapping text with word buttons
- **Touch Targets**: 44x44px minimum for accessibility

## Data Flow

```
PDFViewerScreen
├── Load PDF
│   └── pdfService.loadPDF()
│
├── Display Pages
│   ├── pdfService.getPages()
│   └── PDFPageRenderer
│       └── Word Buttons
│
├── Handle Selection
│   ├── onSelectWord()
│   └── useHighlightStore.addHighlight()
│
└── Update UI
    ├── Highlight colors change
    ├── Toolbar updates count
    └── Stats display updates
```

## Future Enhancements

### Phase 2 (Week 3): Tap Interaction + Popup
- [ ] Show definition popup on word tap
- [ ] Integrate Claude API
- [ ] Display word explanation

### Phase 3 (Week 5): State Persistence
- [ ] Save highlights to Firestore
- [ ] Sync with backend
- [ ] State transitions (underlined → learning → known)

### Phase 4: Advanced Features
- [ ] Text-to-speech for pronunciation
- [ ] Word statistics dashboard
- [ ] Learning analytics
- [ ] Bookmark and notes

## Testing

### Manual Testing Checklist

- [ ] PDF loads correctly
- [ ] Pages display properly
- [ ] Words are selectable
- [ ] Highlights appear correctly
- [ ] Page navigation works
- [ ] Toolbar shows accurate count
- [ ] UI is responsive
- [ ] No memory leaks

### Example PDF URLs for Testing

```
https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf
https://sample-files.com/document.pdf
```

## Troubleshooting

### PDF not loading
- Check URL is accessible
- Verify CORS headers
- Check console for errors

### Words not highlighting
- Ensure store is initialized
- Check highlight ID is unique
- Verify word text matches

### Performance issues
- Consider pagination
- Optimize large PDFs
- Use memo for components

## API Reference

### PDFService Singleton

```typescript
import { pdfService } from '../services';

// Load
pdfService.loadPDF(url)
pdfService.loadPDFFromFile(path)

// Get data
pdfService.getPages()
pdfService.getPage(n)
pdfService.getAllText()
pdfService.getPageCount()

// Search
pdfService.findWords(term)
pdfService.getWordsByPage(n)
pdfService.getWordAtIndex(i)

// Context
pdfService.getContextAroundWord(idx, count)
pdfService.getTextRange(start, end)

// Cleanup
pdfService.clear()
```

### HighlightStore Hook

```typescript
import { useHighlightStore } from '../store';

const store = useHighlightStore();
// All methods available on store object
```

## Files Created

```
frontend/src/
├── services/
│   ├── pdfService.ts          (300+ lines)
│   └── index.ts
├── screens/
│   └── PDFViewerScreen.tsx    (400+ lines)
├── store/
│   ├── highlightStore.ts      (250+ lines)
│   └── index.ts
└── utils/
    ├── wordDetection.ts       (350+ lines)
    └── index.ts
```

Total: **~1500+ lines of code**

## Next Steps

1. Test PDF loading with sample documents
2. Verify highlight functionality
3. Test store state management
4. Optimize performance for large PDFs
5. Implement Week 3 features (tap interaction + popup)

