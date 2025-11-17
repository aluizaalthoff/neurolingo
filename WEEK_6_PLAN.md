# Week 6 Planning: Sentence Construction Exercise System

## Overview
Week 6 focuses on implementing **interactive sentence construction exercises** as the primary learning mechanism. Users will practice using newly learned words in real sentences, reinforcing vocabulary through context and active recall.

---

## Feature Design

### 1. Sentence Construction Exercise
**Goal**: User receives a sentence with a blank, selects a word from the bank to fill it

**Components**:
- Sentence display with highlighted blank (e.g., "The weather was _____ today")
- Word bank showing 4-5 word options (mix of correct answer + distractors)
- Drag-and-drop or tap-to-select interaction
- Feedback on answer (correct/incorrect)
- Progress through multiple sentences

**Example Flow**:
```
Sentence: "The ancient _____ contained valuable manuscripts"
Word Bank: [library] [museum] [bakery] [hospital]

User taps "library" → Correct! ✓
Points: +10
Next sentence...
```

### 2. Exercise Generation via Claude API
**AI Prompt Strategy**:
```
Given these words the user is learning: [list of selected words]
Generate 5 sentence construction exercises:
- Sentence with blank (_____) that uses one of the words
- 3 distractor words (plausible but incorrect)
- Indicate correct answer
- Difficulty level (easy/medium/hard)

Output format: JSON array
```

**Example AI Response**:
```json
{
  "exercises": [
    {
      "id": "ex-001",
      "sentence": "The _____ of the building was damaged in the storm.",
      "correctAnswer": "roof",
      "distractors": ["wall", "foundation", "window"],
      "difficulty": "easy",
      "context": "Structural elements of a building"
    }
  ]
}
```

### 3. State Management (Zustand Store)
**New Store**: `sentenceExerciseStore.ts`

```typescript
interface Exercise {
  id: string;
  sentence: string;
  correctAnswer: string;
  distractors: string[];
  selectedAnswer?: string;
  isCorrect?: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface SentenceExerciseState {
  // State
  exercises: Exercise[];
  currentExerciseIndex: number;
  score: number;
  totalAttempts: number;
  correctAttempts: number;

  // Actions
  loadExercises(exercises: Exercise[]): void;
  selectAnswer(exerciseId: string, answer: string): void;
  nextExercise(): void;
  previousExercise(): void;
  resetExercise(): void;
  submitExercise(): boolean; // Returns true if correct
  getProgress(): { current: number; total: number; percentage: number };
  getScores(): { correct: number; incorrect: number; accuracy: number };
}
```

### 4. UI Components

#### SentenceExerciseScreen
**Location**: `frontend/src/screens/SentenceExerciseScreen.tsx`

**Layout**:
```
┌─────────────────────────────────┐
│  Progress: 2/5  Accuracy: 80%   │
├─────────────────────────────────┤
│                                 │
│  The ancient _____ contained    │
│  valuable manuscripts.          │
│                                 │
├─────────────────────────────────┤
│  Select the correct word:       │
│  ┌──────────┐ ┌──────────┐     │
│  │ library  │ │ museum   │     │
│  └──────────┘ └──────────┘     │
│  ┌──────────┐ ┌──────────┐     │
│  │ bakery   │ │ hospital │     │
│  └──────────┘ └──────────┘     │
│                                 │
│  ┌─────────────────────────────┐│
│  │      Check Answer           ││
│  └─────────────────────────────┘│
└─────────────────────────────────┘
```

**Features**:
- Display current exercise
- Show progress indicator
- Word bank with tap-to-select
- Submit button
- Instant feedback on selection
- Navigation to next/previous

#### WordBankComponent
**Location**: `frontend/src/components/WordBank.tsx`

**Props**:
```typescript
interface WordBankProps {
  words: string[];
  onSelectWord: (word: string) => void;
  selectedWord?: string;
  disabled?: boolean;
  layout?: 'grid' | 'horizontal';
}
```

**Features**:
- Display words in 2x2 grid or horizontal row
- Visual highlight when selected
- Disable button after selection
- Color feedback (green for correct, red for incorrect)

#### ExerciseResultsComponent
**Location**: `frontend/src/components/ExerciseResults.tsx`

**Shows**:
- ✓/✗ Indicator
- Correct answer highlighted
- Explanation or hint
- Points earned
- "Next Exercise" or "Complete" button

### 5. Exercise Flow

```
User Highlights Word in PDF
  ↓
"Practice with exercises" button shown in modal
  ↓
Navigate to SentenceExerciseScreen
  ↓
Generate exercises from selected word(s) via Claude
  ↓
Load exercises into Zustand store
  ↓
Display first exercise
  ↓
User selects word from bank
  ↓
Check answer (store determines if correct)
  ↓
Show feedback (correct/incorrect)
  ↓
Award points (+10 for correct, 0 for incorrect)
  ↓
Navigate to next exercise
  ↓
After 5 exercises, show results screen
  ↓
"Back to PDF" or "More exercises"
```

---

## Implementation Steps

### Step 1: Create Sentence Exercise Store
**File**: `frontend/src/store/sentenceExerciseStore.ts`

- Define Exercise interface
- Create Zustand store with state + actions
- Implement scoring logic
- Implement progress tracking

### Step 2: Create SentenceExerciseScreen
**File**: `frontend/src/screens/SentenceExerciseScreen.tsx`

- Layout with exercise display
- Progress indicator
- Word bank area
- Submit button
- Feedback display

### Step 3: Create WordBank Component
**File**: `frontend/src/components/WordBank.tsx`

- Display words in grid
- Handle selection
- Visual feedback
- Styling

### Step 4: Create Exercise Results Component
**File**: `frontend/src/components/ExerciseResults.tsx`

- Show correct/incorrect
- Display correct answer
- Show points earned
- Navigation buttons

### Step 5: Create Exercise Generation Service
**File**: `frontend/src/services/exerciseService.ts`

- Function to call Claude API with word list
- Parse Claude response into Exercise objects
- Error handling for API failures
- Caching (optional)

### Step 6: Integrate with PDF Viewer Modal
**Update**: `frontend/src/components/WordExplanationModal.tsx`

- Add "Practice" button to modal
- Navigate to SentenceExerciseScreen on click
- Pass selected word to exercise generator

### Step 7: Navigation Setup
**Update**: App navigation to include SentenceExerciseScreen

---

## API Integration: Claude Prompt

**Service Function**:
```typescript
async function generateSentenceExercises(
  words: string[],
  difficulty: 'all' | 'easy' | 'medium' | 'hard' = 'all'
): Promise<Exercise[]> {
  // Call Claude API with prompt
  // Parse response
  // Return Exercise objects
}
```

**Claude Prompt Template**:
```
You are an English language learning assistant.
Generate 5 sentence construction exercises for the following words:
${words.join(', ')}

For each exercise:
1. Create a realistic English sentence with a blank (_____)
2. Fill the blank with one of the target words (the correct answer)
3. Provide 3 plausible distractor words that are similar but incorrect
4. Rate difficulty (easy/medium/hard)

Format as JSON array with this structure:
{
  "exercises": [
    {
      "sentence": "string",
      "correctAnswer": "string",
      "distractors": ["string", "string", "string"],
      "difficulty": "string"
    }
  ]
}

Make sure:
- Sentences use the word in natural context
- Distractors are plausible alternatives
- Vary difficulty levels
- Cover different word forms if applicable
```

---

## Data Models

### Exercise Interface
```typescript
interface Exercise {
  id: string;                          // Unique ID
  sentence: string;                    // "The _____ was magnificent"
  correctAnswer: string;               // "cathedral"
  distractors: string[];               // ["library", "museum", "bridge"]
  selectedAnswer?: string;             // User's choice
  isCorrect?: boolean;                 // Calculated on submit
  difficulty: 'easy' | 'medium' | 'hard';
  wordList?: string[];                 // Which words this exercise uses
  timestamp?: Date;                    // When generated
}

interface ExerciseSession {
  id: string;
  words: string[];                     // Words being practiced
  exercises: Exercise[];
  startTime: Date;
  endTime?: Date;
  score: number;
  totalAttempts: number;
  correctAttempts: number;
  status: 'in-progress' | 'completed';
}
```

---

## Styling

### Word Bank Buttons
- **Default**: Light gray background, dark text
- **Selected**: Purple background, white text
- **Correct**: Green background, white text, checkmark icon
- **Incorrect**: Red background, white text, X icon
- **Disabled**: Gray background, lighter text, opacity reduced

### Exercise Display
- Blank shown with underline: "_____"
- Sentence in larger font (18px)
- Good contrast for readability
- Padding for touch targets (44px minimum)

### Progress Indicator
- Horizontal progress bar
- Current exercise number (e.g., "3/5")
- Accuracy percentage (e.g., "80%")
- Color changes based on accuracy
  - 0-50%: Red
  - 51-75%: Yellow
  - 76-100%: Green

---

## Error Handling

**Scenarios**:
1. Claude API fails to generate exercises
   - Show error message: "Could not generate exercises"
   - Provide retry button
   - Fallback to pre-made exercises (optional)

2. User submits without selecting
   - Show toast: "Please select a word"
   - Don't advance to next exercise

3. Network timeout during generation
   - Show loading spinner
   - Auto-retry after 2 seconds
   - Max 3 retries before error

---

## Performance Considerations

1. **Lazy Load Exercises**: Generate only current + next exercise
2. **Cache Results**: Store completed exercises in Zustand + AsyncStorage
3. **Optimize Images**: Use lightweight SVG for icons
4. **Debounce Selection**: Prevent multiple rapid taps

---

## Testing Checklist

- [ ] Generate exercises for single word
- [ ] Generate exercises for multiple words
- [ ] Select word and see it highlighted
- [ ] Submit correct answer → see success feedback
- [ ] Submit incorrect answer → see error feedback
- [ ] Progress bar updates correctly
- [ ] Accuracy percentage calculates correctly
- [ ] Navigate to next exercise
- [ ] Navigate back to previous exercise
- [ ] Complete all 5 exercises and see results
- [ ] Results show final score and accuracy
- [ ] Can start new set of exercises
- [ ] Data persists (exercises saved in Zustand)
- [ ] No console errors

---

## Success Criteria

✅ Users can practice vocabulary in context
✅ AI generates realistic, varied sentences
✅ Visual feedback is immediate and clear
✅ Progress is tracked and displayed
✅ Exercises are accessible and easy to use
✅ Results are saved for review
✅ Performance is smooth without delays

---

## Future Enhancements

1. **Spaced Repetition**:
   - Track which exercises user struggles with
   - Repeat difficult ones more frequently

2. **Difficulty Levels**:
   - Let user choose easy/medium/hard
   - Adjust AI prompt accordingly

3. **Multiple Question Types**:
   - Fill-in-the-blank (current)
   - Multiple choice
   - Drag-to-match definitions
   - Translate sentence

4. **Leaderboard**:
   - Track high scores
   - Weekly challenges
   - Compare with other users (if multiplayer)

5. **Audio Pronunciation**:
   - Play pronunciation of words
   - Record user pronunciation (advanced)

6. **Detailed Analytics**:
   - Weakest word categories
   - Learning curve over time
   - Time per exercise
   - Retry rates

---

## Implementation Complexity

- **Store**: Low (standard Zustand setup)
- **UI Components**: Medium (requires custom styling)
- **Exercise Generation**: Medium (API integration, parsing)
- **Navigation**: Low (routing setup)
- **Overall**: Medium complexity, ~400-500 lines of code

---

## Timeline Estimate

- Store setup: 1 hour
- UI components: 2 hours
- Exercise service: 1 hour
- Integration: 1 hour
- Testing & refinement: 1 hour
- **Total**: 6 hours

Ready to begin implementation when Xcode finishes downloading!
