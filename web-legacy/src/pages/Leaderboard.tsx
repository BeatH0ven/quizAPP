import React, { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db, DEMO_MODE } from '../lib/firebase';
import { User } from '../types';
import { Loader2, Trophy, Crown } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { clsx } from 'clsx';

export const LeaderboardPage: React.FC = () => {
  const [leaders, setLeaders] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuthStore();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        if (DEMO_MODE) {
          setLeaders([
            { uid: '1', username: 'QuizMaster', totalXP: 5000, level: 10 } as User,
            { uid: '2', username: 'Brainiac', totalXP: 4500, level: 9 } as User,
            { uid: '3', username: 'LogicPro', totalXP: 4000, level: 8 } as User,
            { uid: 'demo-user', username: 'Demo Player', totalXP: 1250, level: 3 } as User,
          ]);
          setLoading(false);
          return;
        }

        const q = query(
          collection(db, 'users'),
          orderBy('totalXP', 'desc'),
          limit(20)
        );
        const snapshot = await getDocs(q);
        const users = snapshot.docs.map(doc => doc.data() as User);
        setLeaders(users);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" /> Leaderboard
        </h1>

        <div className="space-y-3">
          {leaders.map((user, index) => {
            const isCurrentUser = user.uid === currentUser?.uid;
            const rank = index + 1;
            
            return (
              <div 
                key={user.uid}
                className={clsx(
                  "flex items-center gap-4 p-4 rounded-xl transition-all",
                  isCurrentUser 
                    ? "bg-primary text-white shadow-lg transform scale-[1.02]" 
                    : "bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-100 dark:border-slate-700"
                )}
              >
                <div className="flex-shrink-0 w-8 text-center font-bold text-lg">
                  {rank <= 3 ? (
                    <Crown className={clsx(
                      "w-6 h-6 mx-auto",
                      rank === 1 ? "text-yellow-400" :
                      rank === 2 ? "text-gray-400" : "text-amber-600"
                    )} />
                  ) : (
                    <span className="text-gray-400 dark:text-gray-500">#{rank}</span>
                  )}
                </div>

                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 flex items-center justify-center font-bold text-gray-600 dark:text-gray-300">
                  {user.username.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1">
                  <p className="font-bold">{user.username}</p>
                  <p className={clsx("text-xs", isCurrentUser ? "text-white/80" : "text-gray-500 dark:text-gray-400")}>
                    Level {user.level}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold">{user.totalXP}</p>
                  <p className={clsx("text-xs", isCurrentUser ? "text-white/80" : "text-gray-500 dark:text-gray-400")}>XP</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};
