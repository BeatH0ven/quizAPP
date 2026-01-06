import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  description: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ id, title, icon: Icon, color, description }) => {
  return (
    <Link to={`/quiz/${id}/medium`}>
      <motion.div
        whileHover={{ scale: 1.02, rotate: 1 }}
        whileTap={{ scale: 0.98 }}
        className={`relative overflow-hidden p-6 rounded-2xl shadow-lg h-full min-h-[160px] flex flex-col justify-between ${color}`}
      >
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-black/5 rounded-full blur-xl" />
        
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <p className="text-white/80 text-sm leading-tight">{description}</p>
        </div>
      </motion.div>
    </Link>
  );
};
