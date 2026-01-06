import { Timestamp } from 'firebase/firestore';

export interface User {
  uid: string;
  email: string;
  username: string;
  totalXP: number;
  level: number;
  coins: number;
  currentStreak: number;
  bestStreak: number;
  createdAt: Timestamp;
  lastActive: Timestamp;
  preferences?: {
    soundEnabled: boolean;
    musicEnabled: boolean;
    theme: 'light' | 'dark';
    language: string;
  };
}

export type Category = 'logic' | 'creativity' | 'general_knowledge' | 'bright_ideas';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  timeLimit: number;
  createdAt: Timestamp;
}

export interface QuizResult {
  id: string;
  userId: string;
  category: Category;
  difficulty: Difficulty;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeTaken: number;
  hintsUsed: number;
  xpEarned: number;
  coinsEarned: number;
  streakBefore: number;
  streakAfter: number;
  completedAt: Timestamp;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  questionIds: string[];
  rewardXP: number;
  rewardCoins: number;
  date: string;
  isActive: boolean;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  totalScore: number;
  rank: number;
  avatar?: string;
}
