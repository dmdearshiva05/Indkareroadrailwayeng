'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Clock,
  Sparkles,
  CalendarPlus,
  CheckCircle2,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Task, TaskCategory } from '@/lib/types';
import { getCategoryBadge } from '@/lib/utils';
import TaskLibraryModal from '@/components/TaskLibraryModal';
import AssignTaskModal from '@/components/AssignTaskModal';

const CATEGORIES: ('All' | TaskCategory)[] = [
  'All',
  'Opening',
  'Detailing',
  'Customer Handling',
  'Closing',
  'Admin/Social Media',
];

export default function TaskLibraryPage() {
  const router = useRouter();
  const { currentUser, tasks, profiles, createTask, updateTask, deleteTask, assignTask } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | TaskCategory>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [assigningTaskId, setAssigningTaskId] = useState<string | null>(null);

  React.useEffect(() => {
    if (!currentUser) router.push('/');
  }, [currentUser, router]);

  if (!currentUser) return null;

  const employees = useMemo(() => profiles.filter((p) => p.role === 'employee'), [profiles]);

  // Filter tasks by category & search
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
      const matchesQuery =
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [tasks, selectedCategory, searchQuery]);

  const handleOpenCreate = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: {
    title: string;
    description: string;
    category: TaskCategory;
    est_minutes: number;
  }) => {
    if (taskToEdit) {
      updateTask(taskToEdit.id, taskData);
    } else {
      createTask({
        ...taskData,
        created_by: currentUser.id,
      });
    }
  };

  const handleDeleteTask = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete SOP procedure "${title}"?`)) {
      deleteTask(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-red" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Master SOP Repository
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Standard Operating Procedures Library
          </h1>
          <p className="text-xs text-studio-400 mt-1">
            Define, refine and manage detailing checklists, opening/closing steps, and studio workflows
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-brand-red hover:from-red-500 hover:to-brand-redLight text-white font-bold text-sm shadow-xl shadow-brand-red/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New SOP</span>
        </button>
      </div>

      {/* Search and Category Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-studio-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search procedures by title or steps..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-studio-900 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white placeholder-studio-500 outline-none transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-red text-white shadow-md shadow-brand-red/20 font-bold'
                  : 'bg-studio-900 border border-studio-800 text-studio-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.length === 0 ? (
          <div className="col-span-full text-center py-16 rounded-3xl bg-studio-900/40 border border-dashed border-studio-800">
            <BookOpen className="w-12 h-12 text-studio-600 mx-auto mb-3" />
            <h4 className="text-base font-bold text-white">No Procedures Found</h4>
            <p className="text-xs text-studio-400 max-w-sm mx-auto mt-1">
              No SOP procedures match &ldquo;{searchQuery}&rdquo;. Try another search or create a new SOP.
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const badge = getCategoryBadge(task.category);

            return (
              <div
                key={task.id}
                className="bg-studio-900 border border-studio-800 hover:border-studio-700 rounded-3xl p-5 shadow-lg flex flex-col justify-between group transition-all"
              >
                <div>
                  {/* Category and duration header */}
                  <div className="flex items-center justify-between mb-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                      {task.category}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-studio-400 font-medium">
                      <Clock className="w-3 h-3 text-studio-500" />
                      {task.est_minutes} min
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white group-hover:text-brand-redLight transition-colors">
                    {task.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs text-studio-400 line-clamp-3 leading-relaxed">
                    {task.description}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-3 border-t border-studio-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setAssigningTaskId(task.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-red/10 hover:bg-brand-red/20 border border-brand-red/30 text-brand-redLight text-xs font-bold transition-colors"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Assign Now</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(task)}
                      className="p-2 rounded-xl text-studio-400 hover:text-white hover:bg-studio-800 transition-colors"
                      title="Edit SOP"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id, task.title)}
                      className="p-2 rounded-xl text-studio-400 hover:text-red-400 hover:bg-studio-800 transition-colors"
                      title="Delete SOP"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Task Create / Edit Modal */}
      <TaskLibraryModal
        task={taskToEdit}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
      />

      {/* Assign Task Modal (from direct library card) */}
      <AssignTaskModal
        tasks={tasks}
        employees={employees}
        isOpen={Boolean(assigningTaskId)}
        onClose={() => setAssigningTaskId(null)}
        onAssign={assignTask}
        defaultTaskId={assigningTaskId || undefined}
      />
    </div>
  );
}
