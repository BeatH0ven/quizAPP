import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { useGameStore } from '../store/useGameStore';
import { useAuthStore } from '../store/useAuthStore';
import { saveQuizResult } from '../services/userService';
import { motion } from 'framer-motion';
import { Trophy, Star, RotateCcw, Home, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const { score, correctAnswers, questions, hintsRemaining, resetGame, isGameOver } = useGameStore();
  const { user } = useAuthStore();
  const [isSaving, setIsSaving] = useState(true);

  const totalQuestions = questions.length;
  const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  
  // Calculate Rewards
  const xpEarned = score; // 1:1 ratio for simplicity
  const coinsEarned = Math.floor(score / 10);

  useEffect(() => {
    if (!isGameOver || !user) {
      // If accessed directly or not finished
      navigate('/');
      return;
    }

    const save = async () => {
      try {
        await saveQuizResult(user.uid, {
          userId: user.uid,
          category: questions[0]?.category || 'general_knowledge',
          difficulty: questions[0]?.difficulty || 'medium',
          score,
          correctAnswers,
          totalQuestions,
          timeTaken: 0, // Need to track this in store if needed
          hintsUsed: (2 - hintsRemaining.removeWrong) + (2 - hintsRemaining.extraTime) + (2 - hintsRemaining.showClue),
          xpEarned,
          coinsEarned,
        });
        
        // Celebrate
        if (score > 0) {
          confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
          });
        }
      } catch (error) {
        console.error('Failed to save result:', error);
      } finally {
        setIsSaving(false);
      }
    };

    save();
  }, [user, isGameOver, navigate, questions, score, correctAnswers, hintsRemaining, xpEarned, coinsEarned]); // Run once

  const handleHome = () => {
    resetGame();
    navigate('/');
  };

  const handlePlayAgain = () => {
    resetGame();
    // Navigate back to quiz setup or same quiz
    // For now home
    navigate('/');
  };

  return (
    <Layout showNav={false}>
      {isSaving && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="animate-spin text-white">
            <RotateCcw className="w-8 h-8" />
          </div>
        </div>
      )}
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 text-white">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6 w-full max-w-sm"
        >
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-md">
            <Trophy className="w-12 h-12 text-yellow-300" />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
            <p className="text-white/80">Great job keeping your brain active!</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 grid grid-cols-2 gap-4">
            <div className="text-center p-2">
              <p className="text-sm text-white/60 uppercase tracking-wider font-bold">Score</p>
              <p className="text-3xl font-bold">{score}</p>
            </div>
            <div className="text-center p-2">
              <p className="text-sm text-white/60 uppercase tracking-wider font-bold">Accuracy</p>
              <p className="text-3xl font-bold">{accuracy}%</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white text-primary rounded-xl p-4 flex items-center justify-between font-bold">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-current" />
                <span>XP Earned</span>
              </div>
              <span>+{xpEarned}</span>
            </div>
            <div className="bg-white/20 rounded-xl p-4 flex items-center justify-between font-bold">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-300 fill-current" />
                <span>Coins</span>
              </div>
              <span>+{coinsEarned}</span>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={handleHome}
              className="flex-1 bg-white/20 hover:bg-white/30 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-5 h-5" /> Home
            </button>
            <button 
              onClick={handlePlayAgain}
              className="flex-1 bg-white text-primary hover:bg-gray-100 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-5 h-5" /> Play Again
            </button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};
