import React from 'react';
import { AppMode } from '../types';
import { Icon } from './Icons';

interface ModeSwitchProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

export const ModeSwitch: React.FC<ModeSwitchProps> = ({ mode, setMode }) => {
  const isVibe = mode === AppMode.Vibe;

  return (
    <div className="relative flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1 cursor-pointer w-48 mx-auto">
      <div
        className={`absolute top-1 left-1 h-10 w-1/2 rounded-full transition-transform duration-300 ease-in-out transform ${
          isVibe ? 'translate-x-0 bg-gradient-to-r from-pink-500 to-orange-400' : 'translate-x-full bg-gradient-to-r from-blue-500 to-teal-400'
        }`}
      />
      <button onClick={() => setMode(AppMode.Vibe)} className="relative z-10 w-1/2 flex items-center justify-center space-x-2 p-2 rounded-full">
        <Icon name="vibe" className={`w-5 h-5 ${isVibe ? 'text-white' : 'text-gray-500 dark:text-gray-300'}`} />
        <span className={`font-semibold ${isVibe ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>Vibe</span>
      </button>
      <button onClick={() => setMode(AppMode.Thrive)} className="relative z-10 w-1/2 flex items-center justify-center space-x-2 p-2 rounded-full">
        <Icon name="thrive" className={`w-5 h-5 ${!isVibe ? 'text-white' : 'text-gray-500 dark:text-gray-300'}`} />
        <span className={`font-semibold ${!isVibe ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>Thrive</span>
      </button>
    </div>
  );
};
