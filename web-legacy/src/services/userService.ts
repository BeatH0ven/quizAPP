import { doc, updateDoc, increment, serverTimestamp, getDoc, setDoc } from 'firebase/firestore';
import { db, DEMO_MODE } from '../lib/firebase';
import { QuizResult } from '../types';

export const saveQuizResult = async (userId: string, result: Omit<QuizResult, 'id' | 'completedAt' | 'streakBefore' | 'streakAfter'>) => {
  if (DEMO_MODE) {
    console.log('DEMO MODE: Skipping Firestore save', result);
    return;
  }
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) throw new Error('User not found');
  
  const userData = userSnap.data();
  const currentStreak = userData.currentStreak || 0;
  
  // Calculate new streak
  // Simple logic: if score > 0, increment streak. Ideally check dates.
  // For this demo, we assume consecutive play if score > 50%
  const isWin = result.score > 0; // Simplified
  const newStreak = isWin ? currentStreak + 1 : 0;
  
  const quizResultData = {
    ...result,
    userId,
    streakBefore: currentStreak,
    streakAfter: newStreak,
    completedAt: serverTimestamp()
  };

  // 1. Save Result
  await setDoc(doc(db, 'quiz_results', `${userId}-${Date.now()}`), quizResultData);

  // 2. Update User Stats
  await updateDoc(userRef, {
    totalXP: increment(result.xpEarned),
    coins: increment(result.coinsEarned),
    currentStreak: newStreak,
    bestStreak: Math.max(userData.bestStreak || 0, newStreak),
    lastActive: serverTimestamp(),
    [`stats.totalQuizzes`]: increment(1),
    [`stats.totalCorrect`]: increment(result.correctAnswers)
  });

  // 3. Update Leaderboard (Simplified: just update user doc which is queried for leaderboard)
  // Real app might have separate leaderboard collection
};
