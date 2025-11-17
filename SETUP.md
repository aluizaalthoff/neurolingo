# Neurolingo Setup Guide

## Prerequisites

- Node.js (v18+)
- npm or yarn
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)
- Firebase CLI
- Git

## Installation Steps

### 1. Clone Repository & Navigate

```bash
cd /Users/anaalthoff/Desktop/neurolingo
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

**Install React Native specifically:**
```bash
npm install -g react-native-cli
```

### 3. Backend Setup

```bash
cd ../backend
npm install
```

### 4. Firebase Configuration

Create `firebaseConfig/config.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
```

### 5. Anthropic Claude API Setup

Create `.env` file in backend folder:
```
ANTHROPIC_API_KEY=your_api_key_here
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

### 6. Firebase Emulator (Development)

```bash
firebase init emulators
firebase emulators:start
```

This starts:
- Firestore Emulator (port 8080)
- Authentication Emulator (port 9099)
- Functions Emulator (port 5001)

### 7. Deploy Cloud Functions

```bash
cd backend
npm run deploy
```

## Running the App

### iOS

```bash
cd frontend
npm run ios
```

### Android

```bash
cd frontend
npm run android
```

### Web (Development)

```bash
cd frontend
npm start
```

## Project Structure Overview

```
neurolingo/
├── frontend/                    # React Native mobile app
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── screens/            # App screens/pages
│   │   ├── services/           # Business logic services
│   │   ├── utils/              # Helper functions
│   │   └── App.tsx             # Main app component
│   ├── package.json
│   └── app.json
│
├── backend/                     # Cloud Functions & API
│   ├── functions/
│   │   ├── generateExplanation/
│   │   ├── evaluateExercise/
│   │   └── scheduleRepetition/
│   ├── firebaseConfig/
│   ├── package.json
│   └── .env
│
├── docs/                        # Documentation
│   ├── architecture.md
│   ├── api-design.md
│   ├── database-schema.md
│   └── implementation-guide.md
│
├── README.md
├── SETUP.md
└── .gitignore
```

## Environment Variables

### Frontend (.env)
```
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
```

### Backend (.env)
```
ANTHROPIC_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
NODE_ENV=development
```

## Git Configuration

```bash
# Initialize git (if not already done)
git init

# Add initial files
git add .

# Create first commit
git commit -m "Initial project setup: Neurolingo structure and documentation"

# (Optional) Connect to remote
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## Testing Setup

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
npm test
```

## Debugging

### Frontend
- Use React Native Debugger
- Chrome DevTools for web
- Xcode debugger for iOS
- Android Studio debugger for Android

### Backend
- Firebase Functions emulator logs
- Console logs in Cloud Functions
- Firestore browser console

## Common Issues

### Issue: Firebase emulator won't start
**Solution**:
```bash
firebase init
firebase emulators:start --import ./seed-data
```

### Issue: API key not working
**Solution**: Check `.env` file exists and has correct format

### Issue: PDF.js not rendering
**Solution**: Update PDF.js version in package.json

## Next Steps

1. Set up Firebase project in Google Cloud Console
2. Create Anthropic API key
3. Configure security rules in Firestore
4. Set up authentication providers
5. Deploy initial Cloud Functions
6. Create seed data for testing

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Documentation](https://reactnative.dev)
- [Anthropic Claude API](https://docs.anthropic.com)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)

## Support

For issues or questions, check the documentation folder or create an issue in the repository.
