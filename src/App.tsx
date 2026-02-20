/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, Terminal, Shield, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  timestamp: number;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hacker-todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse todos", e);
      }
    }
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('hacker-todos', JSON.stringify(todos));
    }
  }, [todos, isMounted]);

  const addTodo = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      timestamp: Date.now(),
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-hacker-dark selection:bg-hacker-green selection:text-hacker-dark relative overflow-hidden flex flex-col items-center p-4 md:p-8">
      {/* crt effects */}
      <div className="crt-overlay" />
      <div className="scanline" />

      {/* header */}
      <header className="w-full max-w-2xl mb-12 relative z-20">
        <div className="flex items-center gap-3 mb-2">
          <Terminal className="w-8 h-8 text-hacker-green animate-pulse" />
          <h1 className="text-4xl font-bold tracking-tighter uppercase glow-text">
            Hacker_Tasks v1.0
          </h1>
        </div>
        <div className="flex items-center gap-4 text-xs opacity-60">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> SECURE_SESSION</span>
          <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> SYSTEM_ID: {isMounted ? "ONLINE" : "BOOTING..."}</span>
        </div>
        <div className="h-px w-full bg-hacker-green/30 mt-4" />
      </header>

      {/* input section */}
      <main className="w-full max-w-2xl relative z-20 flex-1">
        <form onSubmit={addTodo} className="flex gap-2 mb-8 group">
          <div className="relative flex-1">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="root@system:~/tasks$ enter_new_task_"
              className="w-full bg-transparent border border-hacker-green/40 p-4 font-mono text-hacker-green placeholder:text-hacker-green/30 focus:outline-none focus:border-hacker-green focus:ring-1 focus:ring-hacker-green transition-all glow-border"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-hacker-green/20 text-[10px] pointer-events-none group-focus-within:opacity-0 transition-opacity">
              [CMD_INPUT]
            </div>
          </div>
          <button
            type="submit"
            className="bg-hacker-green text-hacker-dark px-6 font-bold hover:bg-hacker-green/80 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">EXECUTE</span>
          </button>
        </form>
 
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {todos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 border border-dashed border-hacker-green/20 rounded-lg"
              >
                <p className="text-hacker-green/40 italic">NO_TASKS_FOUND_IN_BUFFER</p>
              </motion.div>
            ) : (
              todos.map((todo) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`group flex items-center gap-4 p-4 border border-hacker-green/20 hover:border-hacker-green/60 transition-colors bg-hacker-green/5 ${todo.completed ? 'opacity-50' : ''}`}
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`w-6 h-6 border flex items-center justify-center transition-all ${
                      todo.completed 
                        ? 'bg-hacker-green border-hacker-green text-hacker-dark' 
                        : 'border-hacker-green/40 hover:border-hacker-green'
                    }`}
                  >
                    {todo.completed && <Check className="w-4 h-4" />}
                  </button>
                  
                  <span className={`flex-1 font-mono text-sm md:text-base break-all ${todo.completed ? 'line-through' : ''}`}>
                    {todo.text}
                  </span>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="p-2 text-hacker-green/40 hover:text-red-500 transition-colors"
                      title="TERMINATE_PROCESS"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* footer */}
      <footer className="w-full max-w-2xl mt-12 pt-4 border-t border-hacker-green/10 text-[10px] flex justify-between opacity-40 relative z-20">
        <div>TERMINAL_ID: {isMounted ? Math.random().toString(36).substring(7).toUpperCase() : "---"}</div>
        <div>UPLOADING_TO_LOCAL_STORAGE...</div>
      </footer>
    </div>
  );
}
