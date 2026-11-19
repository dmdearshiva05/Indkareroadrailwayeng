'use client';

import React, { useState } from 'react';
import { X, CalendarPlus, UserCheck, Repeat, Clock, Check } from 'lucide-react';
import { Task, Profile, RecurrenceFrequency } from '@/lib/types';
import { getRelativeDate } from '@/lib/mockData';

interface AssignTaskModalProps {
  tasks: Task[];
  employees: Profile[];
  isOpen: boolean;
  onClose: () => void;
  onAssign: (params: {
    taskId: string;
    employeeId: string;
    startDate: string;
    endDate?: string;
    repeatOption: RecurrenceFrequency;
    selectedDays?: number[];
  }) => void;
  defaultDate?: string;
  defaultTaskId?: string;
}

const DAYS = [
  { label: 'Sun', value: 0 },
  { label: 'Mon', value: 1 },
  { label: 'Tue', value: 2 },
  { label: 'Wed', value: 3 },
  { label: 'Thu', value: 4 },
  { label: 'Fri', value: 5 },
  { label: 'Sat', value: 6 },
];

export default function AssignTaskModal({
  tasks,
  employees,
  isOpen,
  onClose,
  onAssign,
  defaultDate,
  defaultTaskId,
}: AssignTaskModalProps) {
  const [taskId, setTaskId] = useState<string>(defaultTaskId || (tasks[0]?.id ?? ''));
  const [employeeId, setEmployeeId] = useState<string>(employees[0]?.id ?? '');
  const [startDate, setStartDate] = useState<string>(defaultDate || getRelativeDate(0));
  const [endDate, setEndDate] = useState<string>(getRelativeDate(7));
  const [hasEndDate, setHasEndDate] = useState<boolean>(false);
  const [repeatOption, setRepeatOption] = useState<RecurrenceFrequency>('one-time');
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 4, 5]); // Mon-Fri default

  React.useEffect(() => {
    if (defaultTaskId) setTaskId(defaultTaskId);
    if (defaultDate) setStartDate(defaultDate);
    if (employees.length > 0 && !employeeId) {
      setEmployeeId(employees[0].id);
    }
  }, [defaultTaskId, defaultDate, employees, employeeId]);

  if (!isOpen) return null;

  const toggleDay = (day: number) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day].sort());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskId || !employeeId || !startDate) return;

    onAssign({
      taskId,
      employeeId,
      startDate,
      endDate: hasEndDate ? endDate : undefined,
      repeatOption,
      selectedDays: repeatOption === 'weekly' || repeatOption === 'custom' ? selectedDays : undefined,
    });

    onClose();
  };

  const selectedTask = tasks.find((t) => t.id === taskId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-studio-900 border border-studio-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-studio-800 bg-studio-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <CalendarPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Assign SOP Task</h3>
              <p className="text-xs text-studio-400">Schedule detailing procedures for studio staff</p>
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
          {/* Select Task */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Select SOP Procedure
            </label>
            <select
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white outline-none"
            >
              {tasks.map((t) => (
                <option key={t.id} value={t.id}>
                  [{t.category}] {t.title} ({t.est_minutes} min)
                </option>
              ))}
            </select>
            {selectedTask && (
              <p className="mt-1.5 text-xs text-studio-400 italic">
                {selectedTask.description}
              </p>
            )}
          </div>

          {/* Select Employee */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Assign to Detailing Technician
            </label>
            <div className="grid grid-cols-2 gap-2">
              {employees.map((emp) => {
                const isSelected = employeeId === emp.id;
                return (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() => setEmployeeId(emp.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-brand-red/10 border-brand-red text-white'
                        : 'bg-studio-950 border-studio-800 text-studio-400 hover:border-studio-700'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isSelected ? 'bg-brand-red text-white' : 'bg-studio-800 text-studio-300'
                      }`}
                    >
                      {emp.name.charAt(0)}
                    </div>
                    <div className="flex flex-col truncate">
                      <span className="text-xs font-bold text-white truncate">{emp.name}</span>
                      <span className="text-[10px] text-studio-400 truncate">{emp.email}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                Target Date / Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white outline-none"
              />
            </div>

            {hasEndDate && (
              <div>
                <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white outline-none"
                />
              </div>
            )}
          </div>

          {/* Repeat Option */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Recurrence Schedule
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['one-time', 'daily', 'weekly', 'custom'] as RecurrenceFrequency[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setRepeatOption(opt);
                    if (opt !== 'one-time' && !hasEndDate) {
                      setHasEndDate(true);
                    }
                  }}
                  className={`py-2 px-1 rounded-xl text-xs font-semibold capitalize border text-center transition-all ${
                    repeatOption === opt
                      ? 'bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20'
                      : 'bg-studio-950 border-studio-800 text-studio-400 hover:text-white'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Days of week selector if weekly or custom */}
          {(repeatOption === 'weekly' || repeatOption === 'custom') && (
            <div className="p-3.5 rounded-xl bg-studio-950 border border-studio-800 animate-in fade-in">
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
                Active Repeat Days
              </label>
              <div className="flex items-center justify-between gap-1.5">
                {DAYS.map((day) => {
                  const isChecked = selectedDays.includes(day.value);
                  return (
                    <button
                      key={day.value}
                      type="button"
                      onClick={() => toggleDay(day.value)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        isChecked
                          ? 'bg-brand-red text-white shadow'
                          : 'bg-studio-900 text-studio-400 hover:bg-studio-800'
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Toggle End Date */}
          <div className="flex items-center justify-between pt-1">
            <label className="text-xs text-studio-400 cursor-pointer flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasEndDate}
                onChange={(e) => setHasEndDate(e.target.checked)}
                className="w-4 h-4 rounded text-brand-red focus:ring-brand-red border-studio-700 bg-studio-950"
              />
              <span>Set specific end date range</span>
            </label>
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
              Assign Procedure
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
