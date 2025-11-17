# Neurolingo Database Schema

## Collections Structure

### Users Collection
```
users/
  └── {userId}
      ├── email: string
      ├── name: string
      ├── createdAt: timestamp
      ├── language: string (e.g., 'English', 'Spanish')
      ├── nativeLanguage: string
      ├── subscription: {
      │   ├── status: enum ('free', 'premium', 'trial')
      │   ├── startDate: timestamp
      │   └── endDate: timestamp
      └── preferences: {
          ├── notificationsEnabled: boolean
          └── theme: string ('light', 'dark')
```

### Documents Collection
```
documents/
  └── {documentId}
      ├── userId: string (foreign key)
      ├── title: string
      ├── content: string (PDF content or text)
      ├── language: string
      ├── uploadedAt: timestamp
      ├── fileUrl: string (Firebase Storage URL)
      └── stats: {
          ├── wordsExtracted: number
          ├── wordsLearned: number
          └── lastAccessedAt: timestamp
```

### Words Collection
```
words/
  └── {wordId}
      ├── userId: string (foreign key)
      ├── documentId: string (foreign key)
      ├── word: string
      ├── definition: string (AI-generated)
      ├── context: string (sentence from document)
      ├── state: enum ('underlined', 'learning', 'known')
      ├── createdAt: timestamp
      ├── lastReviewedAt: timestamp
      ├── reviewCount: number
      ├── difficulty: number (1-5 scale)
      └── notes: string (user's personal notes)
```

### Exercises Collection
```
exercises/
  └── {exerciseId}
      ├── userId: string (foreign key)
      ├── wordId: string (foreign key)
      ├── type: enum ('sentence_construction', 'translation', 'synonym_replacement')
      ├── prompt: string
      ├── userResponse: string
      ├── aiEvaluation: {
      │   ├── score: number (0-100)
      │   ├── feedback: string
      │   ├── corrections: string
      │   └── timestamp: timestamp
      ├── status: enum ('pending', 'completed', 'failed')
      ├── createdAt: timestamp
      └── completedAt: timestamp
```

### SpacedRepetition Collection
```
spacedRepetition/
  └── {reptitionId}
      ├── userId: string (foreign key)
      ├── wordId: string (foreign key)
      ├── interval: number (days until next review)
      ├── easeFactor: number (SM-2 algorithm)
      ├── nextReviewDate: timestamp
      ├── reviewCount: number
      ├── quality: number (0-5 rating)
      └── lastReviewDate: timestamp
```

### Notes Collection
```
notes/
  └── {noteId}
      ├── userId: string (foreign key)
      ├── wordId: string (foreign key)
      ├── documentId: string (foreign key)
      ├── content: string (rich text)
      ├── tags: array<string>
      ├── createdAt: timestamp
      └── updatedAt: timestamp
```

## Key Relationships

- **Users → Documents**: One-to-Many
- **Users → Words**: One-to-Many
- **Documents → Words**: One-to-Many
- **Words → Exercises**: One-to-Many
- **Words → Notes**: One-to-Many
- **Words → SpacedRepetition**: One-to-One

## Indexes Required

- `users/email` (for authentication)
- `documents/userId` (user's documents)
- `words/userId + state` (user's words by learning state)
- `spacedRepetition/nextReviewDate` (for scheduling)
- `exercises/userId + type` (user's exercises by type)

## Storage Buckets

### Firebase Storage
```
/uploads/
  └── {userId}/
      └── documents/
          └── {documentId}/
              └── {filename}.pdf
```

## Real-time Listeners (Firestore)

Key collections for real-time updates:
- `words/{wordId}` - When word state changes
- `spacedRepetition/{reptitionId}` - When review scheduled
- `exercises/{exerciseId}` - When exercise evaluated
