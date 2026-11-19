'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Assignment, TaskCategory } from '@/lib/types';
import { formatDateLabel, isTaskOverdue } from '@/lib/utils';
import { getRelativeDate } from '@/lib/mockData';
import TaskCard from '@/components/TaskCard';
import ProgressBar from '@/components/ProgressBar';
import NotePhotoModal from '@/components/NotePhotoModal';

const CATEGORIES: ('All' | TaskCategory)[] = [
  'All',
  'Opening',
  'Detailing',
  'Customer Handling',
  'Closing',
  'Admin/Social Media',
];

export default function EmployeeDashboard() {
  const router = useRouter();
  const {
    currentUser,
    assignments,
    toggleAssignmentStatus,
    updateAssignmentNoteAndPhoto,
    lastSyncTime,
  } = useAppStore();

  // Selected date (defaults to today)
  const [selectedDate, setSelectedDate] = useState<string>(getRelativeDate(0));
  const [selectedCategory, setSelectedCategory] = useState<'All' | TaskCategory>('All');
  const [selectedAssignmentForNote, setSelectedAssignmentForNote] = useState<Assignment | null>(null);

  // If not logged in or is a manager, redirect appropriately
  React.useEffect(() => {
    if (!currentUser) {
      router.push('/');
    } else if (currentUser.role === 'manager') {
      // Allow manager to preview or redirect
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  // Filter assignments for current logged in employee & current selected date
  const employeeAssignments = useMemo(() => {
    return assignments.filter((a) => a.employee_id === currentUser.id);
  }, [assignments, currentUser.id]);

  // Tasks specifically for the selected date
  const dateAssignments = useMemo(() => {
    return employeeAssignments.filter((a) => {
      const matchesDate = a.date === selectedDate;
      const matchesCat = selectedCategory === 'All' || a.task?.category === selectedCategory;
      return matchesDate && matchesCat;
    });
  }, [employeeAssignments, selectedDate, selectedCategory]);

  // Overdue tasks across any past date that remain incomplete
  const overdueAssignments = useMemo(() => {
    const todayStr = getRelativeDate(0);
    return employeeAssignments.filter((a) => isTaskOverdue(a, todayStr));
  }, [employeeAssignments]);

  // Metrics for the active day
  const totalTasks = dateAssignments.length;
  const completedTasks = dateAssignments.filter((a) => a.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;

  // Date navigation handlers
  const changeDateBy = (days: number) => {
    const current = new Date(selectedDate + 'T00:00:00');
    current.setDate(current.getDate() + days);
    setSelectedDate(current.toISOString().split('T')[0]);
  };

  const isCurrentDayToday = selectedDate === getRelativeDate(0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Mobile Greeting & Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-studio-900 border border-studio-800 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-red to-red-950 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-brand-red/20 border border-brand-red/40">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] text-brand-red font-bold uppercase tracking-wider block">
              Detailing Technician Bay
            </span>
            <h2 className="text-xl font-black text-white">{currentUser.name}</h2>
            <p className="text-xs text-studio-400">
              Auto Artist Studio &bull; {currentUser.email}
            </p>
          </div>
        </div>

        {/* Sync Indicator */}
        <div className="flex items-center gap-2 self-start sm:self-center px-3 py-1.5 rounded-full bg-studio-950 border border-studio-800 text-[11px] text-studio-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Live Sync Active</span>
        </div>
      </div>

      {/* Date Navigation Bar */}
      <div className="bg-studio-900 border border-studio-800 rounded-2xl p-2.5 sm:p-3 shadow-lg flex items-center justify-between">
        <button
          onClick={() => changeDateBy(-1)}
          className="p-2.5 rounded-xl bg-studio-950 hover:bg-studio-800 border border-studio-800 text-studio-300 hover:text-white transition-colors"
          title="Previous day"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <div className="text-center">
            <span className="text-xs uppercase font-extrabold tracking-wider text-brand-red block">
              {formatDateLabel(selectedDate)}
            </span>
            <span className="text-sm font-bold text-white">{selectedDate}</span>
          </div>

          {!isCurrentDayToday && (
            <button
              onClick={() => setSelectedDate(getRelativeDate(0))}
              className="ml-2 px-2.5 py-1 rounded-lg bg-brand-red/10 border border-brand-red/30 text-[11px] font-bold text-brand-red hover:bg-brand-red hover:text-white transition-colors"
            >
              Today
            </button>
          )}
        </div>

        <button
          onClick={() => changeDateBy(1)}
          className="p-2.5 rounded-xl bg-studio-950 hover:bg-studio-800 border border-studio-800 text-studio-300 hover:text-white transition-colors"
          title="Next day"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Bar Card */}
      <div className="bg-studio-900 border border-studio-800 rounded-3xl p-5 shadow-xl space-y-4">
        <ProgressBar
          completed={completedTasks}
          total={totalTasks}
          label={`${formatDateLabel(selectedDate)}'s SOP Checklist`}
          size="lg"
        />

        {/* Quick Stats Summary */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 text-center border-t border-studio-800/80">
          <div className="p-2.5 rounded-2xl bg-studio-950 border border-studio-800/80">
            <span className="text-[10px] uppercase font-bold text-studio-500 tracking-wider block">
              Total Assigned
            </span>
            <span className="text-lg font-black text-white">{totalTasks}</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-studio-950 border border-studio-800/80">
            <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider block">
              Completed
            </span>
            <span className="text-lg font-black text-emerald-400">{completedTasks}</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-studio-950 border border-studio-800/80">
            <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider block">
              Pending
            </span>
            <span className="text-lg font-black text-amber-400">{pendingTasks}</span>
          </div>
        </div>
      </div>

      {/* Overdue Alert Banner if any overdue tasks exist outside today */}
      {overdueAssignments.length > 0 && !isTaskOverdue(dateAssignments[0] || {} as any, getRelativeDate(0)) && (
        <div className="p-4 rounded-2xl bg-red-950/40 border border-red-800/60 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-red-900/60 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-4 h-4 animate-bounce" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-red-200">
                You have {overdueAssignments.length} overdue task(s) from past days
              </h4>
              <p className="text-[11px] text-red-400/90">
                Check yesterday&apos;s checklist to resolve and close out pending procedures.
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedDate(getRelativeDate(-1))}
            className="px-3 py-1.5 rounded-xl bg-red-900 hover:bg-red-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
          >
            Review Yesterday
          </button>
        </div>
      )}

      {/* Category Pills Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-brand-red text-white shadow-md shadow-brand-red/20 font-bold'
                : 'bg-studio-900 border border-studio-800 text-studio-400 hover:text-white hover:bg-studio-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3.5">
        {dateAssignments.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-3xl bg-studio-900/50 border border-dashed border-studio-800">
            <CheckCircle2 className="w-12 h-12 text-studio-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">No Tasks Assigned</h3>
            <p className="text-xs text-studio-400 max-w-xs mx-auto mt-1">
              There are no SOP procedures scheduled for {formatDateLabel(selectedDate)} in this category.
            </p>
          </div>
        ) : (
          dateAssignments.map((assignment) => (
            <TaskCard
              key={assignment.id}
              assignment={assignment}
              isManager={false}
              onToggleStatus={toggleAssignmentStatus}
              onOpenNotePhoto={setSelectedAssignmentForNote}
            />
          ))
        )}
      </div>

      {/* Note & Photo Modal */}
      <NotePhotoModal
        assignment={selectedAssignmentForNote}
        isOpen={Boolean(selectedAssignmentForNote)}
        onClose={() => setSelectedAssignmentForNote(null)}
        onSave={updateAssignmentNoteAndPhoto}
      />
    </div>
  );
}
