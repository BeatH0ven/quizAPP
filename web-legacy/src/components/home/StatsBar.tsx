import React from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { Star, Flame, Coins } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Level {user.level}</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{user.totalXP} XP</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Streak</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{user.currentStreak}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
          <Coins className="w-5 h-5 text-blue-500 fill-blue-500" />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Coins</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">{user.coins}</p>
        </div>
      </div>
    </div>
  );
};
