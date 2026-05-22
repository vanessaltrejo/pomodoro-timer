'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

const MODE_TIMES: Record<TimerMode, number> = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const MODE_COLORS: Record<TimerMode, { bg: string; tomato: string; accent: string }> = {
  pomodoro: {
    bg: 'bg-[#451212]',
    tomato: 'from-rose-500 to-red-600',
    accent: 'text-rose-200',
  },
  shortBreak: {
    bg: 'bg-[#0f2e2e]',
    tomato: 'from-emerald-400 to-teal-600',
    accent: 'text-emerald-200',
  },
  longBreak: {
    bg: 'bg-[#121e3a]',
    tomato: 'from-sky-400 to-indigo-600',
    accent: 'text-sky-200',
  },
};

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(MODE_TIMES.pomodoro);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = 
      mode === 'pomodoro' ? '#451212' : 
      mode === 'shortBreak' ? '#0f2e2e' : '#121e3a';
    return () => { document.body.style.backgroundColor = ''; };
  }, [mode]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODE_TIMES[mode]);
  };

  const changeMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODE_TIMES[newMode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentColors = MODE_COLORS[mode];
  const percentage = (timeLeft / MODE_TIMES[mode]) * 100;

  return (
    <div className="flex flex-col items-center w-full lg:w-[350px] xl:w-[400px] mx-auto">
      
      {/* Mode Selectors - Closer to title */}
      <div className="glass-dark rounded-full p-1.5 mb-12 flex space-x-1 z-10">
        {(['pomodoro', 'shortBreak', 'longBreak'] as TimerMode[]).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              mode === m 
                ? 'bg-white/20 text-white shadow-lg backdrop-blur-md' 
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            {m === 'shortBreak' ? 'Short' : m === 'longBreak' ? 'Long' : 'Work'}
          </button>
        ))}
      </div>

      {/* The Tomato Timer */}
      <div className="relative flex flex-col items-center justify-center mb-2">
        <div 
          className={`relative flex items-center justify-center w-80 h-64 md:w-85 md:h-68 transition-all duration-1000 ${
            isActive ? 'animate-breathe' : ''
          }`}
        >
          {/* Enhanced Tomato Stem (Calyx) */}
          <div className="absolute -top-6 z-20 flex justify-center items-center">
            <div className="relative">
              {/* Central stem */}
              <div className="w-3 h-10 bg-green-800 rounded-full rotate-[15deg] blur-[0.5px]"></div>
              {/* Leaves (Calyx) */}
              <div className="absolute top-4 -left-6 w-12 h-3 bg-green-700 rounded-full -rotate-[20deg] blur-[0.5px]"></div>
              <div className="absolute top-4 -right-6 w-12 h-3 bg-green-700 rounded-full rotate-[20deg] blur-[0.5px]"></div>
              <div className="absolute top-2 -left-3 w-8 h-3 bg-green-600 rounded-full -rotate-[45deg] blur-[0.5px]"></div>
              <div className="absolute top-2 -right-3 w-8 h-3 bg-green-600 rounded-full rotate-[45deg] blur-[0.5px]"></div>
            </div>
          </div>
          
          {/* Main Body - Squat shape */}
          <div 
            className={`absolute inset-0 bg-gradient-to-br ${currentColors.tomato} opacity-95 transition-all duration-1000 overflow-hidden`}
            style={{
              borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%',
              boxShadow: `
                inset -15px -20px 40px rgba(0,0,0,0.4), 
                inset 15px 20px 30px rgba(255,255,255,0.3),
                0 20px 50px -10px rgba(0,0,0,0.5)
              `,
            }}
          >
            {/* Liquid / Progress overlay */}
            <div 
              className="absolute bottom-0 w-full bg-black/25 transition-all duration-1000 ease-linear"
              style={{ 
                height: `${100 - percentage}%`,
                borderRadius: '0 0 50% 50% / 0 0 55% 55%',
              }}
            />
          </div>

          {/* Time Display */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] font-mono">
              {formatTime(timeLeft)}
            </span>
            <span className={`text-sm font-bold uppercase tracking-[0.3em] opacity-60 ${currentColors.accent}`}>
              {isActive ? 'Focusing' : 'Ready'}
            </span>
          </div>
        </div>

        {/* Unified Controls */}
        <div className="flex items-center space-x-4 mt-8 z-20">
          <button
            onClick={toggleTimer}
            className="w-16 h-16 flex items-center justify-center rounded-2xl glass hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl text-white"
          >
            {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>
          
          <button
            onClick={resetTimer}
            className="w-16 h-16 flex items-center justify-center rounded-2xl glass hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl text-white"
          >
            <RotateCcw size={28} />
          </button>
        </div>
      </div>
    </div>
  );
}
