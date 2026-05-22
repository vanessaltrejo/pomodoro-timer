'use client';

import React, { useState } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface FocusListProps {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

export default function FocusList({ tasks, addTask, toggleTask, deleteTask }: FocusListProps) {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    addTask(newTask.trim());
    setNewTask('');
  };

  return (
    <div className="w-full lg:w-[350px] xl:w-[400px] mx-auto mt-0 px-4">
      <h3 className="text-white/80 font-medium mb-4 text-xl tracking-wide">Focus List</h3>
      
      <form onSubmit={handleSubmit} className="relative mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="What are you working on?"
          className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-5 pr-14 text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-white/30 transition-all shadow-lg backdrop-blur-md"
        />
        <button
          type="submit"
          disabled={!newTask.trim()}
          className="absolute right-2 top-2 p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 disabled:opacity-50 transition-colors"
        >
          <Plus size={20} />
        </button>
      </form>

      <ul className="space-y-3">
        {tasks.map(task => (
          <li 
            key={task.id}
            className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 backdrop-blur-md border border-white/10 shadow-lg
              ${task.completed ? 'bg-white/5 opacity-60' : 'bg-white/10 hover:bg-white/20'}
            `}
          >
            <div className="flex items-center space-x-4 flex-1 cursor-pointer" onClick={() => toggleTask(task.id)}>
              <button 
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                  ${task.completed ? 'bg-emerald-400 border-emerald-400 text-white' : 'border-white/40 text-transparent'}
                `}
              >
                <Check size={14} className={task.completed ? 'opacity-100' : 'opacity-0'} />
              </button>
              <span className={`text-white transition-all duration-300 ${task.completed ? 'line-through text-white/50' : ''}`}>
                {task.text}
              </span>
            </div>
            
            <button 
              onClick={() => deleteTask(task.id)}
              className="p-2 text-white/40 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all duration-200"
            >
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>
      
      {tasks.length === 0 && (
        <div className="text-center text-white/50 py-8">
          No tasks yet. Add a task to focus on during your Pomodoro!
        </div>
      )}
    </div>
  );
}
