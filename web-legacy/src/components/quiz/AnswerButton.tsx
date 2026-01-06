import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Check, X } from 'lucide-react';

interface AnswerButtonProps {
  text: string;
  isSelected: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  isDisabled: boolean;
  onClick: () => void;
  index: number;
}

export const AnswerButton: React.FC<AnswerButtonProps> = ({
  text,
  isSelected,
  isCorrect,
  isWrong,
  isDisabled,
  onClick,
  index
}) => {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={isDisabled}
      className={clsx(
        'w-full p-4 rounded-xl text-left font-semibold text-lg transition-all border-2 relative overflow-hidden',
        {
          'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-primary/50 text-gray-700 dark:text-gray-200': !isSelected && !isCorrect && !isWrong,
          'bg-primary border-primary text-white': isSelected && !isCorrect && !isWrong,
          'bg-green-500 border-green-500 text-white': isCorrect,
          'bg-red-500 border-red-500 text-white': isWrong,
          'opacity-50 cursor-not-allowed': isDisabled && !isSelected && !isCorrect && !isWrong
        }
      )}
    >
      <div className="flex justify-between items-center relative z-10">
        <span>{text}</span>
        {isCorrect && <Check className="w-6 h-6" />}
        {isWrong && <X className="w-6 h-6" />}
      </div>
    </motion.button>
  );
};
