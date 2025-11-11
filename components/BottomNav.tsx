import React from 'react';
import { AppMode } from '../types';
import { Icon } from './Icons';

interface BottomNavProps {
  activeView: string;
  appMode: AppMode;
  onNavigate: (view: 'home' | 'matches' | 'profile') => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, appMode, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: appMode === AppMode.Vibe ? 'vibe' : 'thrive', label: appMode },
    { id: 'matches', icon: 'chat', label: 'Matches' },
    { id: 'profile', icon: 'profile', label: 'Profile' },
  ];

  const activeClasses = appMode === AppMode.Vibe 
    ? 'text-pink-500' 
    : 'text-blue-500';

  const inactiveClasses = 'text-gray-400';

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex justify-around items-center px-4 z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id as 'home' | 'matches' | 'profile')}
          className={`flex flex-col items-center justify-center space-y-1 transition-transform duration-200 ease-in-out transform hover:scale-110 ${activeView === item.id ? activeClasses : inactiveClasses}`}
        >
          <Icon name={item.icon} className="w-7 h-7" />
          <span className="text-xs font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};
