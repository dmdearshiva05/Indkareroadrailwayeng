'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Activity,
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Filter,
  Search,
  MessageSquare,
  Sparkles,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Assignment, TaskCategory } from '@/lib/types';
import { getRelativeDate } from '@/lib/mockData';
import { isTaskOverdue, formatDateLabel } from '@/lib/utils';
import TaskCard from '@/components/TaskCard';
import ProgressBar from '@/components/ProgressBar';
import AssignTaskModal from '@/components/AssignTaskModal';
import NotePhotoModal from '@/components/NotePhotoModal';
import ManagerCommentModal from '@/components/ManagerCommentModal';

export default function ManagerDashboard() {
  const router = useRouter();
  const {
    currentUser,
    profiles,
    tasks,
    assignments,
    assignTask,
    toggleAssignmentStatus,
    updateAssignmentNoteAndPhoto,
    addManagerComment,
    deleteAssignment,
    refresh,
    lastSyncTime,
  } = useAppStore();

  const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all');
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAssignmentForNote, setSelectedAssignmentForNote] = useState<Assignment | null>(null);
  const [selectedAssignmentForComment, setSelectedAssignmentForComment] = useState<Assignment | null>(null);

  const todayStr = getRelativeDate(0);
  const employees = useMemo(() => profiles.filter((p) => p.role === 'employee'), [profiles]);

  // If not logged in, redirect
  React.useEffect(() => {
    if (!currentUser) {
      router.push('/');
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  // Filter today's assignments
  const todayAssignments = useMemo(() => {
    return assignments.filter((a) => a.date === todayStr);
  }, [assignments, todayStr]);

  // Overall statistics for today
  const totalToday = todayAssignments.length;
  const completedToday = todayAssignments.filter((a) => a.status === 'completed').length;
  const pendingToday = totalToday - completedToday;
  const overdueTotal = assignments.filter((a) => isTaskOverdue(a, todayStr)).length;

  // Per-employee completion rates
  const employeeStats = useMemo(() => {
    return employees.map((emp) => {
      const empToday = todayAssignments.filter((a) => a.employee_id === emp.id);
      const total = empToday.length;
      const completed = empToday.filter((a) => a.status === 'completed').length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      const hasOverdue = assignments.some(
        (a) => a.employee_id === emp.id && isTaskOverdue(a, todayStr)
      );

      return {
        ...emp,
        total,
        completed,
        percent,
        hasOverdue,
      };
    });
  }, [employees, todayAssignments, assignments, todayStr]);

  // Filtered task list to display on dashboard
  const displayedAssignments = useMemo(() => {
    return assignments.filter((a) => {
      // Date: today or overdue
      const isToday = a.date === todayStr;
      const isOverdue = isTaskOverdue(a, todayStr);

      if (selectedStatusFilter === 'overdue') {
        if (!isOverdue) return false;
      } else if (selectedStatusFilter === 'completed') {
        if (!isToday || a.status !== 'completed') return false;
      } else if (selectedStatusFilter === 'pending') {
        if (!isToday || a.status !== 'pending') return false;
      } else {
        // 'all': show today's tasks and any overdue tasks
        if (!isToday && !isOverdue) return false;
      }

      // Employee filter
      if (selectedEmployeeFilter !== 'all' && a.employee_id !== selectedEmployeeFilter) {
        return false;
      }

      return true;
    });
  }, [assignments, todayStr, selectedStatusFilter, selectedEmployeeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Top Banner & Quick Assign Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Live Operations Dashboard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Studio SOP Command Center
          </h1>
          <p className="text-xs text-studio-400 mt-1">
            Real-time quality control, detailing workflows & technician accountability
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => refresh()}
            className="p-3 rounded-2xl bg-studio-950 hover:bg-studio-800 border border-studio-800 text-studio-400 hover:text-white transition-colors"
            title="Refresh Live Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsAssignModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-brand-red hover:from-red-500 hover:to-brand-redLight text-white font-bold text-sm shadow-xl shadow-brand-red/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Assign SOP Task</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Completion */}
        <div className="bg-studio-900 border border-studio-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-studio-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Today&apos;s Completion</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">
              {totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0}%
            </span>
            <span className="text-xs text-studio-400 font-medium">
              ({completedToday}/{totalToday} SOPs)
            </span>
          </div>
          <div className="mt-3">
            <ProgressBar completed={completedToday} total={totalToday} size="sm" />
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-studio-900 border border-studio-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-studio-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Procedures</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-400">{pendingToday}</span>
            <span className="text-xs text-studio-400 font-medium">awaiting completion</span>
          </div>
          <p className="mt-3 text-[11px] text-studio-500">In-progress across studio bays</p>
        </div>

        {/* Overdue Tasks */}
        <div className="bg-studio-900 border border-studio-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-studio-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Overdue Alerts</span>
            <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-red-400">{overdueTotal}</span>
            <span className="text-xs text-studio-400 font-medium">past due</span>
          </div>
          <p className="mt-3 text-[11px] text-red-400/80">Requires technician follow-up</p>
        </div>

        {/* Active Technicians */}
        <div className="bg-studio-900 border border-studio-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between text-studio-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Detailing Roster</span>
            <Users className="w-4 h-4 text-brand-red" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{employees.length}</span>
            <span className="text-xs text-studio-400 font-medium">technicians on duty</span>
          </div>
          <p className="mt-3 text-[11px] text-studio-500">Auto Artist studio crew</p>
        </div>
      </div>

      {/* Technician Completion Leaderboard Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-studio-400 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-red" />
          Technician Real-Time Progress
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employeeStats.map((emp) => (
            <div
              key={emp.id}
              onClick={() => setSelectedEmployeeFilter(selectedEmployeeFilter === emp.id ? 'all' : emp.id)}
              className={`p-5 rounded-3xl border cursor-pointer transition-all ${
                selectedEmployeeFilter === emp.id
                  ? 'bg-studio-900 border-brand-red shadow-lg shadow-brand-red/15'
                  : 'bg-studio-900/80 border-studio-800 hover:border-studio-700'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-studio-800 flex items-center justify-center font-black text-sm text-white border border-studio-700">
                    {emp.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{emp.name}</h4>
                    <span className="text-[10px] text-studio-400">{emp.email}</span>
                  </div>
                </div>

                <span className="text-lg font-black text-white">
                  {emp.percent}%
                </span>
              </div>

              <ProgressBar
                completed={emp.completed}
                total={emp.total}
                label={`${emp.completed} of ${emp.total} done`}
                size="sm"
              />

              {emp.hasOverdue && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-red-400 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Has overdue procedures</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Live Task Feed */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand-red" />
              Live Task Stream & Notes
            </h3>
            <span className="text-xs text-studio-400 font-medium">
              ({displayedAssignments.length} procedures)
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <div className="flex items-center bg-studio-950 p-1 rounded-xl border border-studio-800 text-xs">
              {(['all', 'pending', 'completed', 'overdue'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatusFilter(st)}
                  className={`px-3 py-1 rounded-lg capitalize font-medium transition-colors ${
                    selectedStatusFilter === st
                      ? 'bg-brand-red text-white shadow'
                      : 'text-studio-400 hover:text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Employee Filter */}
            <select
              value={selectedEmployeeFilter}
              onChange={(e) => setSelectedEmployeeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-studio-950 border border-studio-800 text-xs text-studio-300 outline-none"
            >
              <option value="all">All Technicians</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Task Cards Grid */}
        <div className="space-y-3.5">
          {displayedAssignments.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-studio-900/40 border border-dashed border-studio-800">
              <CheckCircle2 className="w-12 h-12 text-studio-600 mx-auto mb-3" />
              <h4 className="text-base font-bold text-white">No Matching Procedures</h4>
              <p className="text-xs text-studio-400 max-w-sm mx-auto mt-1">
                There are no tasks matching the selected filters. Use &ldquo;Assign SOP Task&rdquo; to schedule new work.
              </p>
            </div>
          ) : (
            displayedAssignments.map((assignment) => (
              <TaskCard
                key={assignment.id}
                assignment={assignment}
                isManager={true}
                onToggleStatus={toggleAssignmentStatus}
                onOpenNotePhoto={setSelectedAssignmentForNote}
                onOpenManagerComment={setSelectedAssignmentForComment}
                onDeleteAssignment={deleteAssignment}
              />
            ))
          )}
        </div>
      </div>

      {/* Assign Task Modal */}
      <AssignTaskModal
        tasks={tasks}
        employees={employees}
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={assignTask}
      />

      {/* Note & Photo Modal */}
      <NotePhotoModal
        assignment={selectedAssignmentForNote}
        isOpen={Boolean(selectedAssignmentForNote)}
        onClose={() => setSelectedAssignmentForNote(null)}
        onSave={updateAssignmentNoteAndPhoto}
      />

      {/* Manager Comment Modal */}
      <ManagerCommentModal
        assignment={selectedAssignmentForComment}
        isOpen={Boolean(selectedAssignmentForComment)}
        onClose={() => setSelectedAssignmentForComment(null)}
        onSave={addManagerComment}
      />
    </div>
  );
}
