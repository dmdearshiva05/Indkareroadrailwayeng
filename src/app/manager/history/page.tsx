'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  History,
  Download,
  Filter,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  Camera,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Assignment, TaskCategory } from '@/lib/types';
import { exportAssignmentsToCSV, getCategoryBadge, formatDateLabel } from '@/lib/utils';
import { getRelativeDate } from '@/lib/mockData';

const CATEGORIES: ('All' | TaskCategory)[] = [
  'All',
  'Opening',
  'Detailing',
  'Customer Handling',
  'Closing',
  'Admin/Social Media',
];

export default function HistoryPage() {
  const router = useRouter();
  const { currentUser, assignments, profiles } = useAppStore();

  const [dateFilter, setDateFilter] = useState<string>('all');
  const [employeeFilter, setEmployeeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | TaskCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    if (!currentUser) router.push('/');
  }, [currentUser, router]);

  if (!currentUser) return null;

  const employees = useMemo(() => profiles.filter((p) => p.role === 'employee'), [profiles]);

  // Filter assignments
  const filteredAssignments = useMemo(() => {
    const today = getRelativeDate(0);
    const yesterday = getRelativeDate(-1);

    return assignments.filter((a) => {
      // Date filter
      if (dateFilter === 'today' && a.date !== today) return false;
      if (dateFilter === 'yesterday' && a.date !== yesterday) return false;
      if (dateFilter === 'week') {
        const d = new Date(a.date);
        const now = new Date();
        const diffDays = (now.getTime() - d.getTime()) / (1000 * 3600 * 24);
        if (diffDays > 7 || diffDays < -1) return false;
      }

      // Employee filter
      if (employeeFilter !== 'all' && a.employee_id !== employeeFilter) return false;

      // Category filter
      if (categoryFilter !== 'All' && a.task?.category !== categoryFilter) return false;

      // Status filter
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = a.task?.title.toLowerCase().includes(q);
        const matchesNote = a.note?.toLowerCase().includes(q);
        const matchesTech = a.employee?.name.toLowerCase().includes(q);
        if (!matchesTitle && !matchesNote && !matchesTech) return false;
      }

      return true;
    });
  }, [assignments, dateFilter, employeeFilter, categoryFilter, statusFilter, searchQuery]);

  const handleExportCSV = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    exportAssignmentsToCSV(filteredAssignments, `auto_artist_sop_audit_${timestamp}.csv`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-brand-red" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Audit Logs & Quality Verification
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            SOP Execution History & Reporting
          </h1>
          <p className="text-xs text-studio-400 mt-1">
            Filter historical procedures, inspect timestamps & photos, and generate CSV reports
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-brand-red hover:from-red-500 hover:to-brand-redLight text-white font-bold text-sm shadow-xl shadow-brand-red/30 transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Report to CSV</span>
        </button>
      </div>

      {/* Filter Controls Panel */}
      <div className="bg-studio-900 border border-studio-800 rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-studio-400 uppercase tracking-wider pb-2 border-b border-studio-800">
          <Filter className="w-3.5 h-3.5 text-brand-red" />
          <span>Filter Execution Records</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Date range filter */}
          <div>
            <label className="block text-[11px] font-semibold text-studio-400 uppercase tracking-wider mb-1">
              Date Period
            </label>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-white outline-none"
            >
              <option value="all">All Dates</option>
              <option value="today">Today Only</option>
              <option value="yesterday">Yesterday</option>
              <option value="week">Past 7 Days</option>
            </select>
          </div>

          {/* Employee Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-studio-400 uppercase tracking-wider mb-1">
              Technician
            </label>
            <select
              value={employeeFilter}
              onChange={(e) => setEmployeeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-white outline-none"
            >
              <option value="all">All Technicians</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-studio-400 uppercase tracking-wider mb-1">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-white outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-studio-400 uppercase tracking-wider mb-1">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-white outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed Only</option>
              <option value="pending">Pending Only</option>
            </select>
          </div>
        </div>

        {/* Text Search */}
        <div className="relative pt-1">
          <Search className="w-4 h-4 text-studio-500 absolute left-3.5 top-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records by task title, technician name, or note text..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-studio-950 border border-studio-800 text-xs text-white placeholder-studio-500 outline-none"
          />
        </div>
      </div>

      {/* Results Summary & Table */}
      <div className="bg-studio-900 border border-studio-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-studio-800 bg-studio-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Historical Records
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-studio-800 text-studio-300 font-semibold">
              {filteredAssignments.length} found
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-studio-950 text-studio-400 uppercase font-semibold text-[10px] tracking-wider border-b border-studio-800">
              <tr>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Procedure</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Technician</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Completed At</th>
                <th className="py-3.5 px-4">Notes & Photos</th>
                <th className="py-3.5 px-4">Manager Comment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-studio-800/60 text-studio-200">
              {filteredAssignments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-studio-500">
                    No records found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredAssignments.map((a) => {
                  const badge = getCategoryBadge(a.task?.category || 'Detailing');
                  const isCompleted = a.status === 'completed';

                  return (
                    <tr key={a.id} className="hover:bg-studio-850/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono whitespace-nowrap text-white font-medium">
                        {a.date}
                        <span className="block text-[10px] text-studio-500 font-sans">
                          {formatDateLabel(a.date)}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-white max-w-xs">
                        <div className="line-clamp-2">{a.task?.title}</div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          <span className={`w-1 h-1 rounded-full ${badge.dot}`} />
                          {a.task?.category}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-semibold text-white">{a.employee?.name}</div>
                        <div className="text-[10px] text-studio-500">{a.employee?.email}</div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-lg text-[10px]">
                            <CheckCircle2 className="w-3 h-3" /> COMPLETED
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-bold bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-lg text-[10px]">
                            <Clock className="w-3 h-3" /> PENDING
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-studio-400 text-[11px]">
                        {a.completed_at
                          ? new Date(a.completed_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                              month: 'short',
                              day: 'numeric',
                            })
                          : '—'}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="space-y-1">
                          {a.note && (
                            <p className="text-amber-200 text-[11px] line-clamp-2 italic">
                              &ldquo;{a.note}&rdquo;
                            </p>
                          )}
                          {a.photo_url && (
                            <a
                              href={a.photo_url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] text-sky-400 hover:underline"
                            >
                              <Camera className="w-3 h-3" /> View Photo
                            </a>
                          )}
                          {!a.note && !a.photo_url && <span className="text-studio-600">—</span>}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        {a.manager_comment ? (
                          <p className="text-brand-redLight text-[11px] line-clamp-2">
                            {a.manager_comment}
                          </p>
                        ) : (
                          <span className="text-studio-600">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
