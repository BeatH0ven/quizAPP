# Quiz Game (PWA)

A modern, addictive quiz game built with React, TypeScript, Tailwind CSS, and Firebase.
Designed as a Mobile-First Web Application (PWA) to provide a native-like experience on all devices.

## 🚀 Features

- **Authentication**: Login and Register with Firebase Auth
- **Game Mechanics**: Timer, Hints (50/50, +Time, Clue), Scoring, Streaks
- **Progress Tracking**: XP, Levels, Coins
- **Leaderboard**: Global ranking system
- **Dark Mode**: Fully supported

## 🛠 Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion, Lucide Icons
- **State Management**: Zustand
- **Backend**: Firebase (Auth, Firestore)

## 📦 Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Email/Password provider).
4. Enable **Firestore Database** (Start in test mode or set up rules).
5. Create a Web App in Project Settings and copy the config.

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Firestore Rules

Go to Firestore -> Rules and publish:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /users/{userId} {
      allow read: if request.auth != null; // For leaderboard
    }
    match /quiz_results/{resultId} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

### 4. Run the App

```bash
npm install
npm run dev
```

## 📱 Mobile View

This app is designed to look like a mobile app. On desktop, it is centered in a mobile-sized container. On mobile devices, it takes up the full screen.
