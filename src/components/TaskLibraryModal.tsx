'use client';

import React, { useState } from 'react';
import { X, BookOpen, Clock, Check, Plus, Edit2 } from 'lucide-react';
import { Task, TaskCategory } from '@/lib/types';

interface TaskLibraryModalProps {
  task?: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: {
    title: string;
    description: string;
    category: TaskCategory;
    est_minutes: number;
  }) => void;
}

const CATEGORIES: TaskCategory[] = [
  'Opening',
  'Detailing',
  'Customer Handling',
  'Closing',
  'Admin/Social Media',
];

export default function TaskLibraryModal({
  task,
  isOpen,
  onClose,
  onSave,
}: TaskLibraryModalProps) {
  const isEditing = Boolean(task);
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [category, setCategory] = useState<TaskCategory>(task?.category || 'Detailing');
  const [estMinutes, setEstMinutes] = useState<number>(task?.est_minutes || 30);

  React.useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCategory(task.category);
      setEstMinutes(task.est_minutes);
    } else {
      setTitle('');
      setDescription('');
      setCategory('Detailing');
      setEstMinutes(30);
    }
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      description: description.trim(),
      category,
      est_minutes: Number(estMinutes) || 30,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-studio-900 border border-studio-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-studio-800 bg-studio-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              {isEditing ? <Edit2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                {isEditing ? 'Edit SOP Procedure' : 'Create New SOP Procedure'}
              </h3>
              <p className="text-xs text-studio-400">Standardize car detailing studio operations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-studio-400 hover:text-white hover:bg-studio-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
              Procedure Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Clay Bar Decon & Synthetic Lube Prep"
              className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white placeholder-studio-600 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border text-center transition-all ${
                    category === cat
                      ? 'bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20'
                      : 'bg-studio-950 border-studio-800 text-studio-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
              Detailed Operating Steps / Checklist
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Step 1: Spray panel generously with clay lubricant... Step 2: Use light back-and-forth pressure..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white placeholder-studio-600 outline-none resize-none"
            />
          </div>

          {/* Est Minutes */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
              Estimated Duration (Minutes)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="5"
                step="5"
                value={estMinutes}
                onChange={(e) => setEstMinutes(parseInt(e.target.value) || 0)}
                className="w-32 px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white outline-none"
              />
              <div className="flex gap-1.5">
                {[15, 30, 45, 60, 90, 120].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setEstMinutes(mins)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                      estMinutes === mins
                        ? 'bg-brand-red/20 border-brand-red text-brand-red'
                        : 'bg-studio-950 border-studio-800 text-studio-400 hover:text-white'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-studio-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-studio-800 hover:bg-studio-800 text-sm font-medium text-studio-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-red-600 text-white text-sm font-bold shadow-lg shadow-brand-red/20 transition-all"
            >
              <Check className="w-4 h-4" />
              {isEditing ? 'Save Changes' : 'Create SOP Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
