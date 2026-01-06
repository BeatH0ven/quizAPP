import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, Lightbulb, LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface HintControlsProps {
  hints: {
    removeWrong: number;
    extraTime: number;
    showClue: number;
  };
  onUseHint: (type: 'removeWrong' | 'extraTime' | 'showClue') => void;
  disabled: boolean;
}

export const HintControls: React.FC<HintControlsProps> = ({ hints, onUseHint, disabled }) => {
  const HintButton = ({ 
    icon: Icon, 
    count, 
    type, 
    label 
  }: { 
    icon: LucideIcon, 
    count: number, 
    type: 'removeWrong' | 'extraTime' | 'showClue',
    label: string 
  }) => (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => onUseHint(type)}
      disabled={disabled || count === 0}
      className={clsx(
        "flex flex-col items-center gap-1 p-2 rounded-xl transition-colors min-w-[80px]",
        count > 0 && !disabled
          ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40"
          : "bg-gray-100 dark:bg-slate-800 text-gray-400 cursor-not-allowed"
      )}
    >
      <div className="relative">
        <Icon className="w-6 h-6" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
          {count}
        </span>
      </div>
      <span className="text-[10px] font-bold uppercase">{label}</span>
    </motion.button>
  );

  return (
    <div className="flex justify-center gap-4 mt-6">
      <HintButton icon={Zap} count={hints.removeWrong} type="removeWrong" label="50/50" />
      <HintButton icon={Clock} count={hints.extraTime} type="extraTime" label="+15s" />
      <HintButton icon={Lightbulb} count={hints.showClue} type="showClue" label="Clue" />
    </div>
  );
};
