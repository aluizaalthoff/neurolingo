# Neurolingo API Design

## Cloud Functions Endpoints

### 1. Generate Word Explanation
**Function**: `generateExplanation`
**Trigger**: HTTP
**Method**: POST

**Request**:
```json
{
  "word": "serendipity",
  "context": "It was pure serendipity that I found this book.",
  "language": "English",
  "nativeLanguage": "Portuguese"
}
```

**Response**:
```json
{
  "word": "serendipity",
  "definition": "The occurrence of events by chance in a happy or beneficial way",
  "examples": [
    "Meeting my best friend was serendipity",
    "Discovering that restaurant was pure serendipity"
  ],
  "pronunciation": "/ˌserənˈdɪpɪti/",
  "wordType": "noun",
  "difficulty": 4,
  "synonyms": ["luck", "chance", "fortune"],
  "relatedWords": ["coincidence", "providence"]
}
```

### 2. Evaluate Exercise
**Function**: `evaluateExercise`
**Trigger**: HTTP
**Method**: POST

**Request**:
```json
{
  "exerciseType": "sentence_construction",
  "word": "serendipity",
  "prompt": "Create a sentence using the word 'serendipity'",
  "userResponse": "The serendipity of meeting her changed my life completely",
  "nativeLanguage": "Portuguese",
  "targetLanguage": "English"
}
```

**Response**:
```json
{
  "score": 85,
  "isCorrect": true,
  "feedback": "Excellent use of the word! Your sentence structure is natural and the meaning is clear.",
  "corrections": null,
  "suggestions": [
    "You could also say: 'Meeting her by pure serendipity transformed my life'"
  ],
  "explanation": "Your sentence correctly uses 'serendipity' to express a fortunate coincidence. The tense and structure are appropriate."
}
```

### 3. Schedule Spaced Repetition
**Function**: `scheduleRepetition`
**Trigger**: HTTP or Firestore (after exercise completion)
**Method**: POST

**Request**:
```json
{
  "wordId": "word_123",
  "userId": "user_456",
  "quality": 4,
  "previousInterval": 1,
  "previousEaseFactor": 2.5
}
```

**Response**:
```json
{
  "nextReviewDate": "2024-01-20T10:30:00Z",
  "interval": 4,
  "easeFactor": 2.6,
  "reviewCount": 3
}
```

**Algorithm**: SM-2 (SuperMemo 2)
- Adjusts review intervals based on user performance
- Scales from 1 day to months based on learning progress

## Firestore Real-time Listeners

### Word State Changes
```javascript
// Listen for changes in word learning state
db.collection('words')
  .where('userId', '==', userId)
  .where('state', '==', 'underlined')
  .onSnapshot((snapshot) => {
    // Update UI with underlined words
  });
```

### Exercise Notifications
```javascript
// Listen for exercise evaluations
db.collection('exercises')
  .where('userId', '==', userId)
  .where('status', '==', 'completed')
  .onSnapshot((snapshot) => {
    // Show exercise results
  });
```

## Authentication

**Firebase Authentication**
- Email/Password
- Google Sign-In
- Apple Sign-In (iOS)

**User Token Verification**:
- All protected endpoints require valid Firebase ID token
- Token passed in Authorization header: `Authorization: Bearer <idToken>`

## Error Handling

### Standard Error Response
```json
{
  "error": {
    "code": "INVALID_WORD",
    "message": "The word could not be found or processed",
    "details": "Word 'xyz' is not recognized in the database"
  }
}
```

### HTTP Status Codes
- `200 OK` - Success
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Auth required
- `404 Not Found` - Resource not found
- `429 Too Many Requests` - Rate limited
- `500 Internal Server Error` - Server error

## Rate Limiting

- **Free users**: 10 requests/minute
- **Premium users**: 100 requests/minute
- **Admin**: Unlimited

## Security Considerations

1. **Input Validation**: All user inputs sanitized
2. **SQL Injection Prevention**: Using Firestore (NoSQL)
3. **CORS**: Only allow requests from app domain
4. **API Key Protection**: Claude API key stored in Cloud Functions secrets
5. **Data Encryption**: Sensitive data encrypted at rest

## Webhook Events

Future webhooks for integrations:
- Word learned
- Exercise completed
- Spaced repetition due
- Subscription updated

## Version Management

Current API Version: `v1`
URLs follow pattern: `/api/v1/function-name`

Migration path for v2 when needed, maintaining backward compatibility.
