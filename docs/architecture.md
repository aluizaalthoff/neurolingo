# Neurolingo Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Neurolingo                              │
│                      (React Native App)                         │
│                                                                 │
│  ┌─────────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  PDF Viewer &   │  │  Word State  │  │  Exercise Module │  │
│  │  Text Extract   │  │  Management  │  │  (Sentence, etc) │  │
│  └────────┬────────┘  └──────┬───────┘  └────────┬─────────┘  │
│           │                  │                    │            │
│           └──────────────────┼────────────────────┘            │
│                              │                                 │
└──────────────────────────────┼─────────────────────────────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
        ┌───────────▼──────────┐  ┌──────▼────────────┐
        │  Firebase (Auth &    │  │  Cloud Functions │
        │  Firestore Realtime) │  │  (Anthropic API) │
        │                      │  │                  │
        │  • User Data         │  │  • Word Explana- │
        │  • Words & States    │  │    tion          │
        │  • Exercises         │  │  • Exercise      │
        │  • Notes             │  │    Evaluation    │
        │  • Spaced Repet.     │  │  • SM-2 Schedul. │
        └──────────────────────┘  └──────────────────┘
```

## Layer Architecture

### 1. Presentation Layer (React Native)

**Components**:
- `PDFViewerScreen` - Display and interact with PDFs
- `ExerciseScreen` - Exercise selection and completion
- `ProgressScreen` - Learning stats and progress
- `SettingsScreen` - User preferences

**State Management**: Zustand (lightweight, performant)

### 2. Business Logic Layer

**Services**:
- `PDFService` - Extract text from PDFs
- `WordService` - Manage word data and states
- `ExerciseService` - Handle exercise workflows
- `StorageService` - Local device storage

**Hooks**: Custom React hooks for common operations

### 3. Data Layer

**Local Storage**:
- SQLite (React Native) for offline-first approach
- Realm for complex queries
- AsyncStorage for simple key-value

**Remote Storage**:
- Firestore for primary data
- Firebase Storage for PDF files
- Realtime sync with conflict resolution

### 4. API Layer

**Cloud Functions**:
```
Cloud Functions
├── generateExplanation/
│   ├── index.ts
│   └── anthropic-client.ts
├── evaluateExercise/
│   ├── index.ts
│   ├── validators/
│   └── evaluators/
└── scheduleRepetition/
    ├── index.ts
    └── sm2-algorithm.ts
```

## Data Flow

### Word Learning Flow
```
1. User opens PDF
   ↓
2. User underlines unknown word
   ↓
3. Word state set to "underlined"
   ↓
4. User taps word for explanation
   ↓
5. Cloud Function calls Claude API
   ↓
6. Explanation displayed in popup
   ↓
7. Word state changes to "learning"
   ↓
8. Scheduled for spaced repetition
```

### Exercise Flow
```
1. User starts exercise for a word
   ↓
2. Exercise prompt displayed
   ↓
3. User completes exercise
   ↓
4. Cloud Function evaluates response
   ↓
5. Feedback & corrections displayed
   ↓
6. If successful:
   - Word state → "known" OR reschedule
   - Spaced repetition updated
   ↓
7. If unsuccessful:
   - Word remains in learning
   - Scheduled for earlier review
```

## Key Design Patterns

### 1. Repository Pattern
- Abstracts data access logic
- Allows switching between Firebase and local storage
- Example: `WordRepository`, `ExerciseRepository`

### 2. Observer Pattern (Real-time Sync)
- Firestore listeners for live updates
- UI automatically updates when data changes
- Conflict resolution for offline changes

### 3. Service Locator Pattern
- Cloud Functions as separate services
- Easy to scale and maintain independently
- Clear separation of concerns

### 4. State Machine
- Word states: underlined → learning → known → review
- Exercise states: pending → completed → evaluated
- Clear transitions and validations

## Offline-First Strategy

1. **Local SQLite Database**
   - Caches Firestore data
   - Allows offline exercise completion

2. **Sync Queue**
   - Queues changes while offline
   - Syncs when connection restored
   - Handles conflicts with server

3. **PDF Caching**
   - Downloads PDFs for offline access
   - Stores in device storage

## Scalability Considerations

### Horizontal Scaling
- Cloud Functions auto-scale based on demand
- Firestore handles concurrent users
- Firebase Storage for CDN delivery of PDFs

### Optimization
- Pagination for large word lists
- Lazy loading of exercise content
- Compression of PDF files
- Caching strategies for API responses

## Security Architecture

```
┌─────────────────────────────────────────────┐
│         Authentication Layer                │
│  (Firebase Auth + ID Token Verification)   │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│       Authorization Layer                   │
│  (Firestore Security Rules)                │
│  • Users can only access own data           │
│  • Read/Write/Delete permissions            │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│      Data Layer (Encrypted)                 │
│  • Sensitive data encrypted at rest         │
│  • HTTPS for all communications             │
└─────────────────────────────────────────────┘
```

## Performance Metrics

**Target Performance**:
- PDF load: < 2 seconds
- Word explanation generation: < 5 seconds
- Exercise evaluation: < 10 seconds
- Exercise result display: < 1 second

**Monitoring**:
- Firebase Performance Monitoring
- Crashlytics for error tracking
- Custom analytics for user behavior

## Future Enhancements

1. **Voice Features**
   - Speech-to-text for pronunciation practice
   - Audio explanations

2. **Machine Learning**
   - Personalized difficulty adjustment
   - Predict optimal spaced repetition intervals

3. **Social Features**
   - Leaderboards
   - Group learning challenges

4. **Content Management**
   - Admin dashboard for content creation
   - Language packs

5. **Advanced Analytics**
   - Learning patterns
   - Predictive performance metrics
