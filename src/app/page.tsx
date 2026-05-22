'use client';

import { useState } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';
import FocusList, { Task } from '@/components/FocusList';
import ZenGarden from '@/components/ZenGarden';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    const task: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTasks([...tasks, task]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <main className="min-h-screen py-8 px-4 sm:px-8 xl:px-12 flex flex-col relative z-10 max-w-[1600px] mx-auto">

      {/* Header */}
      <header className="w-full mx-auto mb-16 mt-4 flex justify-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3 drop-shadow-lg">
          <span className="text-4xl md:text-5xl">🍅</span>
          Pomodoro
        </h1>
      </header>

      {/* 
        Responsive Layout:
        3-Column Grid on desktop, collapsing to 1 column on smaller screens.
      */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Column 1: Pomodoro Timer */}
        <div className="w-full flex justify-center sticky top-8">
          <PomodoroTimer />
        </div>

        {/* Column 2: Focus List */}
        <div className="w-full flex justify-center sticky top-8">
          <FocusList
            tasks={tasks}
            addTask={addTask}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        </div>

        {/* Column 3: Zen Garden */}
        <div className="w-full flex justify-center sticky top-8">
          <ZenGarden completedCount={completedCount} />
        </div>

      </section>

      <footer className="mt-16 pb-8 text-center text-white/40 text-sm">
        <p>Stay focused, stay healthy.</p>
      </footer>
    </main>
  );
}
