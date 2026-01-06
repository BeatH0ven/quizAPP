import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, ArrowRight } from 'lucide-react';

export const DailyChallengeCard: React.FC = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-1 rounded-2xl"
    >
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl relative overflow-hidden">
        <div className="flex justify-between items-start relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold px-2 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3" /> Daily Challenge
              </span>
              <span className="text-gray-400 text-xs flex items-center gap-1">
                <Clock className="w-3 h-3" /> 12h left
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Logic Master</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Complete 5 logic puzzles to earn bonus XP!</p>
            
            <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              Start Challenge <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10 rotate-12">
            <Zap className="w-32 h-32" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
