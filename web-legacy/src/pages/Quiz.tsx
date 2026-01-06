import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { QuizHeader } from '../components/quiz/QuizHeader';
import { AnswerButton } from '../components/quiz/AnswerButton';
import { HintControls } from '../components/quiz/HintControls';
import { useGameStore } from '../store/useGameStore';
import { fetchQuestions } from '../services/quizService';
import { Category, Difficulty } from '../types';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const QuizPage: React.FC = () => {
  const { category, difficulty } = useParams<{ category: string; difficulty: string }>();
  const navigate = useNavigate();
  const { 
    questions, 
    currentIndex, 
    timeRemaining, 
    score, 
    hintsRemaining,
    startGame, 
    tickTimer, 
    submitAnswer, 
    nextQuestion, 
    useHint: applyHint,
    endGame 
  } = useGameStore();

  const [isLoading, setIsLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]);
  const [showClue, setShowClue] = useState(false);

  // Initialize Game
  useEffect(() => {
    const initGame = async () => {
      if (category && difficulty) {
        setIsLoading(true);
        const fetchedQuestions = await fetchQuestions(category as Category, difficulty as Difficulty);
        startGame(`${category}-${difficulty}-${Date.now()}`, fetchedQuestions);
        setIsLoading(false);
      }
    };
    initGame();
  }, [category, difficulty, startGame]);

  // Timer Logic
  useEffect(() => {
    if (isLoading || isAnswered) return;
    
    const timer = setInterval(() => {
      tickTimer();
      if (timeRemaining <= 1) { // Check if it's about to hit 0
         // Handle timeout if needed, for now it stops at 0
         // Maybe auto-submit wrong answer?
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isLoading, isAnswered, timeRemaining, tickTimer]);

  // Reset local state on new question
  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setHiddenOptions([]);
    setShowClue(false);
  }, [currentIndex]);

  const handleAnswer = useCallback((index: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    const currentQ = questions[currentIndex];
    const isCorrect = index === currentQ.correctAnswerIndex;
    
    // Calculate points: Base 100 + Time Bonus
    const points = isCorrect ? 100 + Math.ceil(timeRemaining * 2) : 0;
    
    if (isCorrect) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      // Play sound
    }

    submitAnswer(currentQ.id, index, isCorrect, points);

    // Wait and move next
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        nextQuestion();
      } else {
        endGame();
        navigate('/results');
      }
    }, 1500);
  }, [isAnswered, questions, currentIndex, timeRemaining, submitAnswer, nextQuestion, endGame, navigate]);

  const handleUseHint = (type: 'removeWrong' | 'extraTime' | 'showClue') => {
    applyHint(type);
    
    if (type === 'removeWrong') {
      const currentQ = questions[currentIndex];
      const wrongOptions = currentQ.options
        .map((_, idx) => idx)
        .filter(idx => idx !== currentQ.correctAnswerIndex);
      
      // Shuffle and take 2
      const toHide = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);
      setHiddenOptions(toHide);
    } else if (type === 'showClue') {
      setShowClue(true);
    }
  };

  if (isLoading || !questions[currentIndex]) {
    return (
      <Layout showNav={false}>
        <div className="h-screen flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-gray-500">Preparing your quiz...</p>
        </div>
      </Layout>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <Layout showNav={false}>
      <QuizHeader 
        currentQuestion={currentIndex}
        totalQuestions={questions.length}
        timeRemaining={timeRemaining}
        score={score}
      />

      <div className="p-6 pb-32">
        {/* Question */}
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <span className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
            {currentQ.category.replace('_', ' ')} • {currentQ.difficulty}
          </span>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
            {currentQ.questionText}
          </h2>
          {showClue && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: 'auto' }}
               className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 text-sm rounded-xl border border-yellow-200 dark:border-yellow-900/50"
             >
               💡 Hint: {currentQ.explanation.substring(0, 50)}...
             </motion.div>
          )}
        </motion.div>

        {/* Answers */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {currentQ.options.map((option, index) => {
              if (hiddenOptions.includes(index)) return null;
              
              const isSelected = selectedAnswer === index;
              const isCorrect = isAnswered && index === currentQ.correctAnswerIndex;
              const isWrong = isAnswered && isSelected && index !== currentQ.correctAnswerIndex;

              return (
                <AnswerButton
                  key={index}
                  index={index}
                  text={option}
                  isSelected={isSelected}
                  isCorrect={isCorrect}
                  isWrong={isWrong}
                  isDisabled={isAnswered}
                  onClick={() => handleAnswer(index)}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* Hints */}
        <HintControls 
          hints={hintsRemaining} 
          onUseHint={handleUseHint}
          disabled={isAnswered} 
        />
      </div>
    </Layout>
  );
};
