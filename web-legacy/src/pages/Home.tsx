import React from 'react';
import { Layout } from '../components/layout/Layout';
import { StatsBar } from '../components/home/StatsBar';
import { CategoryCard } from '../components/home/CategoryCard';
import { DailyChallengeCard } from '../components/home/DailyChallengeCard';
import { useAuthStore } from '../store/useAuthStore';
import { Brain, Lightbulb, Palette, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const HomePage: React.FC = () => {
  const { user } = useAuthStore();

  const categories = [
    {
      id: 'logic',
      title: 'Logic',
      icon: Brain,
      color: 'bg-blue-500',
      description: 'Test your reasoning and problem-solving skills'
    },
    {
      id: 'creativity',
      title: 'Creativity',
      icon: Palette,
      color: 'bg-purple-500',
      description: 'Unleash your imagination and artistic sense'
    },
    {
      id: 'general_knowledge',
      title: 'Knowledge',
      icon: Lightbulb,
      color: 'bg-emerald-500',
      description: 'Challenge your understanding of the world'
    },
    {
      id: 'bright_ideas',
      title: 'Bright Ideas',
      icon: Sparkles,
      color: 'bg-orange-500',
      description: 'Quick thinking and innovative solutions'
    }
  ];

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Hi, {user?.username || 'Player'}! 👋
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Let's learn something new today</p>
          </div>
          <div className="w-10 h-10 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
             {/* Avatar placeholder */}
             <div className="w-full h-full flex items-center justify-center bg-primary text-white font-bold">
               {user?.username?.charAt(0).toUpperCase()}
             </div>
          </div>
        </div>

        {/* Stats */}
        <StatsBar />

        {/* Daily Challenge */}
        <section>
          <DailyChallengeCard />
        </section>

        {/* Categories */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Categories</h2>
            <button className="text-primary text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CategoryCard {...cat} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
