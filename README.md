# Neurolingo - English Learning App

A mobile application built with React Native that helps users master English through contextual reading, interactive exercises, and AI-powered evaluation.

## Project Overview

Neurolingo uses PDF documents as the primary learning material. Users can read English texts, highlight unknown words, receive AI-powered explanations, practice with various exercises, and track their learning progress. All app content is in English to maximize language exposure.

## Tech Stack

### Frontend
- **React Native** - Cross-platform mobile development (iOS & Android)
- **PDF.js** - PDF text extraction and rendering
- **Rich Text Input** - For note-taking features
- **Audio Recording Library** - For future voice exercises

### Backend
- **Firebase/Supabase** - Database and authentication
- **Anthropic Claude API** - AI for word explanations and exercise evaluation
- **Cloud Functions** - Serverless functions for:
  - Word explanation generation
  - Exercise evaluation
  - Spaced repetition scheduling

## Development Roadmap

### Week 1-2: Core Reading Features
- PDF viewer implementation
- Word detection system
- Underline system for marking unknown words

### Week 3: Interaction & Explanations
- Tap interaction on underlined words
- AI-powered popup with word explanations

### Week 4: Learning Tracking
- Notes section for user annotations
- Knowledge rating system

### Week 5: State Persistence
- Word state management: underlined → learning → known
- Database persistence

### Week 6-7: Sentence Construction Exercise ⭐ (PRIORITY)
- User input for sentence building
- Real-time validation

### Week 8: AI Evaluation
- Claude API integration for sentence evaluation
- Feedback generation

### Week 9: Translation Exercise
- Translation practice
- AI evaluation

### Week 10: Synonym Replacement
- Synonym replacement exercises
- Learning reinforcement

### Week 11: Spaced Repetition
- Scheduling algorithm implementation
- Review scheduling

### Week 12: Monetization & Polish
- Subscription integration
- Final polish and optimization

## Project Structure

```
neurolingo/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   └── utils/
│   ├── App.tsx
│   └── package.json
├── backend/
│   ├── functions/
│   │   ├── generateExplanation/
│   │   ├── evaluateExercise/
│   │   └── scheduleRepetition/
│   ├── firebaseConfig/
│   └── package.json
├── docs/
│   ├── api-design.md
│   ├── database-schema.md
│   └── architecture.md
└── README.md
```

## Getting Started

1. Clone the repository
2. Set up Firebase/Supabase project
3. Configure Anthropic Claude API keys
4. Install dependencies: `npm install`
5. Run development server: `npm start`

## Key Features

- 📖 PDF-based English learning materials
- ✏️ Interactive word highlighting and underlining
- 🤖 AI-powered word definitions and explanations
- 📝 Note-taking system for personal annotations
- 🎯 Multiple exercise types (sentence construction, translation, synonyms)
- 📊 Progress tracking and learning analytics
- 🔄 Spaced repetition scheduling for optimal retention
- 🌐 100% English interface for maximum language immersion

## API Integration

### Claude API
- Word explanations
- Sentence evaluation
- Exercise feedback

### Firebase/Supabase
- User authentication
- Data storage
- Real-time sync

## Contributing

Contributions are welcome! Please follow the development roadmap and maintain code quality standards.

## License

[Add your license here]
