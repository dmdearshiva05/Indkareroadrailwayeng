import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Assignment, TaskCategory } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateLabel(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function isTaskOverdue(assignment: Assignment, todayDateStr: string): boolean {
  if (assignment.status === 'completed') return false;
  // If assignment date is before today, it's overdue
  return assignment.date < todayDateStr;
}

export function getCategoryBadge(category: TaskCategory): {
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (category) {
    case 'Opening':
      return {
        bg: 'bg-amber-950/40',
        text: 'text-amber-400',
        border: 'border-amber-800/50',
        dot: 'bg-amber-400',
      };
    case 'Detailing':
      return {
        bg: 'bg-rose-950/40',
        text: 'text-rose-400',
        border: 'border-rose-800/50',
        dot: 'bg-rose-500',
      };
    case 'Customer Handling':
      return {
        bg: 'bg-sky-950/40',
        text: 'text-sky-400',
        border: 'border-sky-800/50',
        dot: 'bg-sky-400',
      };
    case 'Closing':
      return {
        bg: 'bg-indigo-950/40',
        text: 'text-indigo-400',
        border: 'border-indigo-800/50',
        dot: 'bg-indigo-400',
      };
    case 'Admin/Social Media':
      return {
        bg: 'bg-emerald-950/40',
        text: 'text-emerald-400',
        border: 'border-emerald-800/50',
        dot: 'bg-emerald-400',
      };
    default:
      return {
        bg: 'bg-zinc-800',
        text: 'text-zinc-300',
        border: 'border-zinc-700',
        dot: 'bg-zinc-400',
      };
  }
}

export function exportAssignmentsToCSV(assignments: Assignment[], filename = 'auto_artist_sop_report.csv') {
  const headers = [
    'Date',
    'Task Title',
    'Category',
    'Assigned Employee',
    'Status',
    'Est. Minutes',
    'Completed At',
    'Employee Notes',
    'Photo URL',
    'Manager Comments',
  ];

  const rows = assignments.map((a) => {
    const date = a.date;
    const title = a.task?.title || 'Unknown Task';
    const category = a.task?.category || 'General';
    const employee = a.employee?.name || 'Unassigned';
    const status = a.status.toUpperCase();
    const est = a.task?.est_minutes?.toString() || '30';
    const completedAt = a.completed_at ? new Date(a.completed_at).toLocaleString() : 'N/A';
    const note = (a.note || '').replace(/"/g, '""');
    const photo = a.photo_url || '';
    const managerComment = (a.manager_comment || '').replace(/"/g, '""');

    return [
      `"${date}"`,
      `"${title.replace(/"/g, '""')}"`,
      `"${category}"`,
      `"${employee}"`,
      `"${status}"`,
      `"${est}"`,
      `"${completedAt}"`,
      `"${note}"`,
      `"${photo}"`,
      `"${managerComment}"`,
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
