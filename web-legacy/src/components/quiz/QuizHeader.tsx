import React from 'react';
import { motion } from 'framer-motion';
import { Clock, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuizHeaderProps {
  currentQuestion: number;
  totalQuestions: number;
  timeRemaining: number;
  score: number;
}

export const QuizHeader: React.FC<QuizHeaderProps> = ({ 
  currentQuestion, 
  totalQuestions, 
  timeRemaining,
  score 
}) => {
  const navigate = useNavigate();
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  
  // Color for timer based on urgency
  const timerColor = timeRemaining > 10 ? 'text-gray-900 dark:text-white' : 'text-red-500 animate-pulse';

  return (
    <div className="bg-white dark:bg-slate-900 p-4 shadow-sm relative z-20">
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={() => navigate('/')}
          className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full"
        >
          <X className="w-6 h-6 text-gray-500" />
        </button>
        
        <div className={`flex items-center gap-2 font-mono font-bold text-xl ${timerColor}`}>
          <Clock className="w-5 h-5" />
          <span>{timeRemaining}s</span>
        </div>
        
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold text-sm">
          {score} pts
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <p className="text-center text-xs text-gray-400 mt-2">
        Question {currentQuestion + 1} / {totalQuestions}
      </p>
    </div>
  );
};
