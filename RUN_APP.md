# 🚀 How to Run Neurolingo Locally

## Prerequisites Installed ✅

- Node.js v22.12.0
- npm 10.9.0
- Xcode (for iOS)
- Dependencies installed in `frontend/node_modules`

## Quick Start - 3 Steps

### Step 1: Navigate to Frontend

```bash
cd /Users/anaalthoff/Desktop/neurolingo/frontend
```

### Step 2: Start the Development Server

Open Terminal 1:
```bash
npm start
```

You'll see a Metro Bundler interface. When asked to choose a platform, select:
- **Press `i`** for iOS
- **Press `a`** for Android
- **Press `w`** for Web (if available)

### Step 3: Watch the Simulator Open

The app will:
1. Build the project
2. Open the iOS Simulator automatically
3. Deploy the app to the simulator
4. You'll see Neurolingo running!

---

## 📱 What You'll See

**Home Screen:**
- Welcome message: "Welcome back!"
- Learning stats (Words Learned, Daily Streak, Your Level)
- Progress bar to next level
- Sample documents
- Learning tips

**PDF Viewer (tap a document):**
- Full screen PDF display
- Words as clickable buttons
- Tap a word to highlight it (yellow + purple border)
- Floating toolbar for navigation
- Word count statistics

---

## 🛠️ Alternative: If npm start Doesn't Work

### Option 1: Run iOS Directly

```bash
npm run ios
```

### Option 2: Run Android

```bash
npm run android
```

### Option 3: Run with Specific Port

If port 8081 is busy:
```bash
npm start -- --port 8082
```

---

## 🐛 Troubleshooting

### "Port 8081 is already in use"
**Solution:** Choose port 8082 when prompted, or kill the process:
```bash
lsof -ti:8081 | xargs kill -9
npm start
```

### "Simulator not opening"
**Solution:** Open Simulator manually first:
```bash
open -a Simulator
npm run ios
```

### "Build failed"
**Solution:** Clean build:
```bash
npm start -- --reset-cache
```

### "Module not found"
**Solution:** Reinstall dependencies:
```bash
rm -rf node_modules
npm install
npm start
```

---

## 📊 App Structure at Runtime

When running, the app loads:
1. **HomeScreen** - Main dashboard with documents
2. **Navigation** - Tap to navigate between screens
3. **PDFViewerScreen** - Full PDF viewer with highlighting
4. **Theme System** - Purple/violet design system applied
5. **State Management** - Zustand store for highlights

---

## ✨ Features to Test

- [ ] View Home screen with stats
- [ ] See mock documents
- [ ] Tap a document to open PDF
- [ ] Tap words to highlight them
- [ ] See word count in toolbar
- [ ] Navigate between pages
- [ ] Toggle toolbar visibility

---

## 📝 Development Notes

- **Hot Reload:** Changes are reflected instantly
- **TypeScript:** Fully typed for autocompletion
- **Design System:** Colors, spacing, and components ready
- **State:** Zustand store managing highlights

---

## 🚀 Next Steps After Running

Once the app is running:

1. **Week 3:** Tap word → show explanation popup
2. **Week 3:** Integrate Claude API for definitions
3. **Week 4:** Add notes section
4. **Week 5:** Save to Firestore
5. And more...

---

## 📍 Project Structure

```
/Users/anaalthoff/Desktop/neurolingo/
├── frontend/
│   ├── src/
│   │   ├── App.tsx                  ← Main app entry
│   │   ├── screens/                 ← HomeScreen, PDFViewerScreen
│   │   ├── components/              ← Button, Card, Input
│   │   ├── theme/                   ← Design system
│   │   ├── services/                ← pdfService
│   │   ├── store/                   ← highlightStore (Zustand)
│   │   ├── types/                   ← TypeScript types
│   │   └── utils/                   ← wordDetection utilities
│   ├── node_modules/                ← Dependencies (installed)
│   ├── package.json                 ← Updated with compatible versions
│   ├── tsconfig.json                ← TypeScript config
│   ├── babel.config.js              ← Babel config
│   ├── metro.config.js              ← Metro bundler config
│   └── index.js                     ← App entry point
└── ...
```

---

## 🎉 You're Ready!

Just run:

```bash
cd /Users/anaalthoff/Desktop/neurolingo/frontend
npm start
```

And see your English learning app come to life! 🚀

