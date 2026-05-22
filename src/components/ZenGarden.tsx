'use client';

import React from 'react';

interface ZenGardenProps {
  completedCount: number;
}

export default function ZenGarden({ completedCount }: ZenGardenProps) {
  // Determine plant stage based on completed tasks
  const stage = Math.min(completedCount, 5); // Max stage 5

  return (
    <div className="w-full lg:w-[350px] xl:w-[400px] mx-auto glass-dark rounded-3xl pt-6 pb-4 px-6 mt-4 flex flex-col items-center relative overflow-hidden">
      <h3 className="text-white/80 font-medium mb-4 text-xl tracking-wide self-start w-full border-b border-white/10 pb-4">
        Zen Garden
      </h3>

      <div className="relative w-full h-[330px] flex items-end justify-center">
        {/* Background glow based on stage */}
        <div 
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            background: stage > 0 ? 'radial-gradient(circle at center 100%, rgba(52, 211, 153, 0.2) 0%, transparent 70%)' : 'none',
            opacity: stage > 0 ? 0.7 : 0
          }}
        />

        {/* The Pot / Soil */}
        <div className="relative z-10 w-36 h-14 bg-[#2a1a1a] rounded-b-[40px] rounded-t-sm shadow-[inset_0_4px_12px_rgba(0,0,0,0.8)] border-t border-[#3d2727] flex justify-center">
          {/* Plant Container */}
          <div className="absolute bottom-[100%] w-full flex justify-center items-end">
            
            {/* Stage 0: Just soil glow */}
            {stage === 0 && (
              <div className="w-16 h-4 bg-emerald-400/30 blur-xl rounded-full mb-1 animate-pulse shadow-[0_0_20px_rgba(52,211,153,0.4)]"></div>
            )}

            {/* Central Stem - Vine-like organic growth */}
            <div className={`absolute bottom-0 w-2.5 bg-gradient-to-t from-green-950 via-green-800 to-emerald-500 rounded-full transition-all duration-1000 origin-bottom 
              ${stage === 1 ? 'h-16' : stage === 2 ? 'h-32' : stage === 3 ? 'h-48' : stage === 4 ? 'h-60' : stage >= 5 ? 'h-68' : 'h-0 opacity-0'}
            `} style={{ borderRadius: '4px 4px 0 0', transform: stage > 2 ? 'rotate(-1deg)' : 'none' }}>
              
              {/* Stage 1: Initial Leaves (Staggered) */}
              <div className={`absolute top-4 -left-5 w-6 h-3 bg-emerald-500 rounded-full -rotate-[40deg] origin-right transition-all duration-700 delay-300 ${stage >= 1 ? 'scale-100' : 'scale-0'}`}></div>
              <div className={`absolute top-10 -right-5 w-6 h-3 bg-emerald-600 rounded-full rotate-[35deg] origin-left transition-all duration-700 delay-500 ${stage >= 1 ? 'scale-100' : 'scale-0'}`}></div>

              {/* Stage 2: Middle Branches (Longer, vine-like) */}
              <div className={`absolute top-20 -left-14 w-16 h-2 bg-green-800 rounded-full -rotate-[25deg] origin-right transition-all duration-1000 delay-300 ${stage >= 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                 <div className="absolute -top-1 -left-3 w-5 h-4 bg-emerald-400 rounded-full -rotate-12"></div>
              </div>
              <div className={`absolute top-28 -right-14 w-16 h-2 bg-green-700 rounded-full rotate-[20deg] origin-left transition-all duration-1000 delay-500 ${stage >= 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                 <div className="absolute -top-1 -right-3 w-5 h-4 bg-emerald-500 rounded-full rotate-12"></div>
              </div>

              {/* Stage 3: Lower Fruit Clusters */}
              <div className={`absolute top-18 -left-12 flex flex-col items-center transition-all duration-1000 delay-700 ${stage >= 3 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                {/* Large Tomato 1 */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-red-600 shadow-[0_0_20px_rgba(239,68,68,0.7)] animate-breathe">
                  <div className="absolute -top-1 left-4 w-2.5 h-2.5 bg-green-600 rotate-45 rounded-sm"></div>
                </div>
              </div>
              <div className={`absolute top-26 -right-10 flex flex-col items-center transition-all duration-1000 delay-900 ${stage >= 3 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                {/* Large Tomato 2 */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-red-600 shadow-[0_0_20px_rgba(239,68,68,0.7)] animate-breathe" style={{ animationDelay: '0.4s' }}>
                  <div className="absolute -top-1 left-4 w-2.5 h-2.5 bg-green-600 rotate-45 rounded-sm"></div>
                </div>
              </div>

              {/* Stage 4: High Branches (Long and curvy) */}
              <div className={`absolute top-44 -left-16 w-20 h-2 bg-green-800 rounded-full -rotate-[15deg] origin-right transition-all duration-1000 delay-300 ${stage >= 4 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                <div className="absolute -top-1 -left-4 w-6 h-5 bg-emerald-400 rounded-full -rotate-12"></div>
              </div>
              <div className={`absolute top-50 -right-16 w-20 h-2 bg-green-700 rounded-full rotate-[15deg] origin-left transition-all duration-1000 delay-500 ${stage >= 4 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                <div className="absolute -top-1 -right-4 w-6 h-5 bg-emerald-500 rounded-full rotate-12"></div>
              </div>

              {/* Stage 5: Top Fruit Clusters (The Final Harvest) */}
              <div className={`absolute top-42 -left-14 flex flex-col items-center transition-all duration-1000 delay-700 ${stage >= 5 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-red-600 shadow-[0_0_20px_rgba(239,68,68,0.7)] animate-breathe" style={{ animationDelay: '0.8s' }}>
                  <div className="absolute -top-1 left-4 w-2.5 h-2.5 bg-green-600 rotate-45 rounded-sm"></div>
                </div>
              </div>
              <div className={`absolute top-48 -right-14 flex flex-col items-center transition-all duration-1000 delay-900 ${stage >= 5 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-red-600 shadow-[0_0_20px_rgba(239,68,68,0.7)] animate-breathe" style={{ animationDelay: '1.2s' }}>
                  <div className="absolute -top-1 left-4 w-2.5 h-2.5 bg-green-600 rotate-45 rounded-sm"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-2 text-center h-12 flex flex-col items-center justify-center">
        <p className="text-white/80 text-base font-bold tracking-wide">
          {stage === 0 && 'Complete a task to plant a seed.'}
          {stage === 1 && 'A seed has sprouted! 🌱'}
          {stage === 2 && 'Your vine is taking shape. 🌿'}
          {stage === 3 && 'The first fruits appear! 🍅'}
          {stage === 4 && 'Lush growth everywhere! ✨'}
          {stage >= 5 && 'Full Harvest! You are a focus master. 🍅🍅'}
        </p>
      </div>
    </div>
  );
}
