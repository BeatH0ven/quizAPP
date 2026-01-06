import React from 'react';
import { Layout } from '../components/layout/Layout';
import { useAuthStore } from '../store/useAuthStore';
import { auth } from '../lib/firebase';
import { LogOut, Star, Flame, Coins, Calendar } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, setUser } = useAuthStore();

  const handleLogout = async () => {
    await auth.signOut();
    setUser(null);
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
          <button 
            onClick={handleLogout}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mb-6 text-center border border-gray-100 dark:border-slate-700">
          <div className="w-24 h-24 bg-primary text-white text-4xl font-bold rounded-full flex items-center justify-center mx-auto mb-4">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{user.username}</h2>
          <p className="text-gray-500 dark:text-gray-400">Member since {new Date().getFullYear()}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total XP</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.totalXP}</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Best Streak</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.bestStreak}</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Coins</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.coins}</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Level</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.level}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};
