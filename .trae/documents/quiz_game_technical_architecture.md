## 1. Architecture Design

```mermaid
graph TD
    A[React Native App] --> B[Expo SDK]
    B --> C[React Navigation]
    B --> D[Context API]
    B --> E[Firebase SDK]
    E --> F[Firebase Auth]
    E --> G[Firestore Database]
    E --> H[Firebase Storage]
    E --> I[Firebase Functions]

    subgraph "Frontend Layer"
        A
        B
        C
        D
    end

    subgraph "Firebase Services"
        F
        G
        H
        I
    end
```

## 2. Technology Description

- **Frontend**: React Native@0.72 + Expo@49 + React Navigation@6
- **State Management**: React Context API + useReducer hooks
- **Backend**: Firebase v9 modular SDK
- **Database**: Firestore (NoSQL)
- **Authentication**: Firebase Auth (Email/Password + Social)
- **Storage**: Firebase Storage (optional assets)
- **Development**: Expo CLI, Metro bundler

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| /splash | Initial loading screen with app branding |
| /auth/login | User authentication with email/password |
| /auth/register | New user registration |
| /home | Main dashboard with stats and category selection |
| /quiz/:category/:difficulty | Active quiz session with questions |
| /results | Post-quiz score summary and rewards |
| /profile | User statistics, achievements, settings |
| /leaderboard | Global rankings and friend comparisons |
| /settings | App preferences and account management |

## 4. API Definitions

### 4.1 Authentication APIs

```
POST /api/auth/register
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|-------------|-------------|
| email | string | true | User email address |
| password | string | true | User password (min 6 chars) |
| username | string | true | Display name |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| uid | string | Firebase user ID |
| email | string | Registered email |
| username | string | Display name |

```
POST /api/auth/login
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|-------------|-------------|
| email | string | true | User email address |
| password | string | true | User password |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| uid | string | Firebase user ID |
| email | string | User email |
| token | string | JWT access token |

### 4.2 Quiz APIs

```
GET /api/quiz/categories
```

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| categories | array | Available quiz categories |
| difficulties | array | Easy, Medium, Hard options |

```
POST /api/quiz/start
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|-------------|-------------|
| category | string | true | Quiz category |
| difficulty | string | true | Difficulty level |
| userId | string | true | Firebase user ID |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| quizId | string | Unique quiz session ID |
| questions | array | Array of question objects |
| timeLimit | number | Total time in seconds |

```
POST /api/quiz/submit
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|-------------|-------------|
| quizId | string | true | Quiz session ID |
| answers | array | true | Array of answer objects |
| timeTaken | number | true | Total time in seconds |
| hintsUsed | number | false | Number of hints used |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| score | number | Total points earned |
| correctAnswers | number | Number of correct answers |
| totalQuestions | number | Total questions in quiz |
| xpEarned | number | Experience points gained |
| coinsEarned | number | Coins rewarded |
| streakUpdated | boolean | Whether streak was increased |

## 5. Data Model

### 5.1 Database Schema

```mermaid
erDiagram
    USER ||--o{ QUIZ_RESULT : creates
    USER ||--o{ USER_PROGRESS : has
    USER ||--o{ DAILY_CHALLENGE : participates
    CATEGORY ||--o{ QUESTION : contains
    QUESTION ||--o{ QUIZ_RESULT : answered_in
    USER ||--o{ LEADERBOARD_ENTRY : appears_on

    USER {
        string uid PK
        string email UK
        string username
        number totalXP
        number level
        number coins
        number currentStreak
        number bestStreak
        timestamp createdAt
        timestamp lastActive
    }

    QUESTION {
        string id PK
        string category FK
        string difficulty
        string questionText
        array options
        number correctAnswerIndex
        string explanation
        number timeLimit
        timestamp createdAt
    }

    QUIZ_RESULT {
        string id PK
        string userId FK
        string category
        string difficulty
        number score
        number correctAnswers
        number totalQuestions
        number timeTaken
        number hintsUsed
        number xpEarned
        number coinsEarned
        timestamp completedAt
    }

    USER_PROGRESS {
        string userId PK,FK
        object categoryProgress
        number totalQuizzes
        number totalCorrect
        number accuracy
        array achievements
        timestamp updatedAt
    }

    DAILY_CHALLENGE {
        string id PK
        string title
        string description
        array questionIds
        number rewardXP
        number rewardCoins
        timestamp date
        boolean isActive
    }

    LEADERBOARD_ENTRY {
        string userId PK,FK
        string username
        number totalScore
        number weeklyScore
        number monthlyScore
        number rank
        timestamp lastUpdated
    }
```

### 5.2 Data Definition Language

**Users Collection**
```javascript
// Firestore collection: users
collection('users').doc(uid).set({
  email: 'user@example.com',
  username: 'PlayerOne',
  totalXP: 0,
  level: 1,
  coins: 100,
  currentStreak: 0,
  bestStreak: 0,
  createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  lastActive: firebase.firestore.FieldValue.serverTimestamp(),
  preferences: {
    soundEnabled: true,
    musicEnabled: true,
    theme: 'light',
    language: 'en'
  }
});
```

**Questions Collection**
```javascript
// Firestore collection: questions
collection('questions').add({
  category: 'logic',
  difficulty: 'medium',
  questionText: 'What comes next in the sequence: 2, 4, 8, 16, ?',
  options: ['24', '32', '20', '18'],
  correctAnswerIndex: 1,
  explanation: 'Each number doubles the previous one (powers of 2)',
  timeLimit: 30,
  createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  usedCount: 0
});
```

**Quiz Results Collection**
```javascript
// Firestore collection: quiz_results
collection('quiz_results').add({
  userId: 'user_uid',
  category: 'creativity',
  difficulty: 'hard',
  score: 850,
  correctAnswers: 8,
  totalQuestions: 10,
  timeTaken: 180,
  hintsUsed: 2,
  xpEarned: 85,
  coinsEarned: 25,
  streakBefore: 3,
  streakAfter: 4,
  completedAt: firebase.firestore.FieldValue.serverTimestamp()
});
```

**Daily Challenges Collection**
```javascript
// Firestore collection: daily_challenges
collection('daily_challenges').add({
  title: 'Logic Master',
  description: 'Complete 5 logic puzzles to earn bonus rewards',
  questionIds: ['q1', 'q2', 'q3', 'q4', 'q5'],
  rewardXP: 200,
  rewardCoins: 50,
  date: new Date().toISOString().split('T')[0],
  isActive: true,
  createdAt: firebase.firestore.FieldValue.serverTimestamp()
});
```

## 6. Security Rules

```javascript
// Firestore Security Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read questions but not write
    match /questions/{questionId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admin via backend
    }
    
    // Users can create and read their own quiz results
    match /quiz_results/{resultId} {
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Users can read daily challenges
    match /daily_challenges/{challengeId} {
      allow read: if request.auth != null;
    }
    
    // Users can read leaderboard (public data)
    match /leaderboard/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 7. Offline Support Strategy

- **Local Storage**: AsyncStorage for caching user data, quiz history, and settings
- **Offline Queue**: Pending actions (quiz submissions, profile updates) queued for sync
- **Cached Questions**: Preload question sets for offline quiz sessions
- **Sync Manager**: Background sync when connection restored
- **Conflict Resolution**: Last-write-wins for non-critical data, user confirmation for conflicts

## 8. Performance Optimization

- **Image Optimization**: Use React Native FastImage, lazy loading for assets
- **State Management**: Memoization for expensive computations, useMemo/useCallback hooks
- **Database Queries**: Pagination for large datasets, indexed queries
- **Bundle Size**: Code splitting, dynamic imports, tree shaking
- **Memory Management**: Proper cleanup in useEffect, image caching limits