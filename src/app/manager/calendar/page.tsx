'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  User,
  CheckCircle2,
  AlertTriangle,
  Move,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Assignment } from '@/lib/types';
import { getRelativeDate } from '@/lib/mockData';
import { getCategoryBadge } from '@/lib/utils';
import AssignTaskModal from '@/components/AssignTaskModal';

export default function CalendarWeekPage() {
  const router = useRouter();
  const {
    currentUser,
    profiles,
    tasks,
    assignments,
    moveAssignmentDate,
    assignTask,
  } = useAppStore();

  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
    const d = new Date();
    const day = d.getDay(); // 0 is Sunday
    d.setDate(d.getDate() - day);
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState<string>('all');
  const [assignModalDate, setAssignModalDate] = useState<string | null>(null);
  const [draggedAssignmentId, setDraggedAssignmentId] = useState<string | null>(null);

  React.useEffect(() => {
    if (!currentUser) router.push('/');
  }, [currentUser, router]);

  if (!currentUser) return null;

  const employees = useMemo(() => profiles.filter((p) => p.role === 'employee'), [profiles]);

  // Generate 7 days for the current week
  const weekDays = useMemo(() => {
    const days: { dateStr: string; dayName: string; dayNum: number; isToday: boolean }[] = [];
    const todayStr = getRelativeDate(0);

    for (let i = 0; i < 7; i++) {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();

      days.push({
        dateStr,
        dayName,
        dayNum,
        isToday: dateStr === todayStr,
      });
    }
    return days;
  }, [currentWeekStart]);

  const handlePrevWeek = () => {
    const prev = new Date(currentWeekStart);
    prev.setDate(prev.getDate() - 7);
    setCurrentWeekStart(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(currentWeekStart);
    next.setDate(next.getDate() + 7);
    setCurrentWeekStart(next);
  };

  const handleToday = () => {
    const d = new Date();
    const day = d.getDay();
    d.setDate(d.getDate() - day);
    d.setHours(0, 0, 0, 0);
    setCurrentWeekStart(d);
  };

  // Drag and drop handlers
  const onDragStart = (e: React.DragEvent, assignmentId: string) => {
    e.dataTransfer.setData('text/plain', assignmentId);
    setDraggedAssignmentId(assignmentId);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent, targetDate: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedAssignmentId;
    if (id) {
      moveAssignmentDate(id, targetDate);
      setDraggedAssignmentId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-brand-red" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Interactive Week Schedule
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Studio SOP Calendar Grid
          </h1>
          <p className="text-xs text-studio-400 mt-1">
            Drag and drop SOP procedures across days to balance detailing workloads
          </p>
        </div>

        {/* Navigation & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Employee Filter */}
          <select
            value={selectedEmployeeFilter}
            onChange={(e) => setSelectedEmployeeFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-studio-300 outline-none"
          >
            <option value="all">All Technicians</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>

          {/* Week Nav */}
          <div className="flex items-center bg-studio-950 p-1 rounded-xl border border-studio-800">
            <button
              onClick={handlePrevWeek}
              className="p-1.5 rounded-lg text-studio-400 hover:text-white hover:bg-studio-800 transition-colors"
              title="Previous week"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-2.5 py-1 text-xs font-bold text-studio-300 hover:text-white"
            >
              Current Week
            </button>
            <button
              onClick={handleNextWeek}
              className="p-1.5 rounded-lg text-studio-400 hover:text-white hover:bg-studio-800 transition-colors"
              title="Next week"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Drag & Drop Hint */}
      <div className="flex items-center gap-2 text-xs text-studio-500 bg-studio-950 px-4 py-2 rounded-xl border border-studio-850">
        <Move className="w-3.5 h-3.5 text-brand-red" />
        <span>Tip: Drag any task card to another day column to reschedule instantly.</span>
      </div>

      {/* 7-Day Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {weekDays.map((day) => {
          // Tasks for this specific day
          const dayAssignments = assignments.filter((a) => {
            const matchesDay = a.date === day.dateStr;
            const matchesEmp =
              selectedEmployeeFilter === 'all' || a.employee_id === selectedEmployeeFilter;
            return matchesDay && matchesEmp;
          });

          return (
            <div
              key={day.dateStr}
              onDragOver={onDragOver}
              onDrop={(e) => onDrop(e, day.dateStr)}
              className={`flex flex-col min-h-[460px] rounded-3xl border p-3.5 transition-all ${
                day.isToday
                  ? 'bg-studio-900 border-brand-red/50 shadow-lg shadow-brand-red/10'
                  : 'bg-studio-900/60 border-studio-800 hover:border-studio-700'
              }`}
            >
              {/* Day Column Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-studio-800 mb-3">
                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider block ${
                      day.isToday ? 'text-brand-red' : 'text-studio-400'
                    }`}
                  >
                    {day.dayName}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-black text-white">{day.dayNum}</span>
                    {day.isToday && (
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.2 rounded bg-brand-red text-white">
                        Today
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Add Button */}
                <button
                  onClick={() => setAssignModalDate(day.dateStr)}
                  className="p-1.5 rounded-xl bg-studio-950 hover:bg-brand-red hover:text-white border border-studio-800 text-studio-400 transition-all"
                  title={`Assign SOP for ${day.dateStr}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Tasks in this day column */}
              <div className="flex-1 space-y-2 overflow-y-auto">
                {dayAssignments.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center p-4 border border-dashed border-studio-800/80 rounded-2xl text-center">
                    <span className="text-[11px] text-studio-500 font-medium">No tasks</span>
                    <button
                      onClick={() => setAssignModalDate(day.dateStr)}
                      className="mt-1 text-[10px] text-brand-red hover:underline font-semibold"
                    >
                      + Assign
                    </button>
                  </div>
                ) : (
                  dayAssignments.map((a) => {
                    const badge = getCategoryBadge(a.task?.category || 'Detailing');
                    const isCompleted = a.status === 'completed';

                    return (
                      <div
                        key={a.id}
                        draggable
                        onDragStart={(e) => onDragStart(e, a.id)}
                        className={`p-2.5 rounded-2xl border cursor-grab active:cursor-grabbing transition-all ${
                          isCompleted
                            ? 'bg-studio-950/70 border-emerald-950/50 opacity-80'
                            : 'bg-studio-950 border-studio-800 hover:border-brand-red/60 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`inline-block w-2 h-2 rounded-full ${badge.dot}`}
                            title={a.task?.category}
                          />
                          <span className="text-[10px] text-studio-500 font-medium flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5" />
                            {a.task?.est_minutes || 30}m
                          </span>
                        </div>

                        <h5
                          className={`text-xs font-bold leading-snug line-clamp-2 ${
                            isCompleted ? 'text-studio-400 line-through' : 'text-white'
                          }`}
                        >
                          {a.task?.title}
                        </h5>

                        <div className="mt-2 flex items-center justify-between text-[10px] text-studio-400">
                          <span className="truncate max-w-[80px]">
                            {a.employee?.name?.split(' ')[0] || 'Tech'}
                          </span>
                          {isCompleted ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <span className="w-2 h-2 rounded-full border border-studio-600" />
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Assign Task Modal */}
      <AssignTaskModal
        tasks={tasks}
        employees={employees}
        isOpen={Boolean(assignModalDate)}
        onClose={() => setAssignModalDate(null)}
        onAssign={assignTask}
        defaultDate={assignModalDate || undefined}
      />
    </div>
  );
}
