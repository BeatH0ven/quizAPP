import React from 'react';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showNav = true }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        <main className="flex-1 overflow-y-auto pb-20 no-scrollbar">
          {children}
        </main>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
};
