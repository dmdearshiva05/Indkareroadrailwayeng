import React from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({
  completed,
  total,
  label = 'Tasks Completed',
  size = 'md',
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const heightClasses = {
    sm: 'h-2',
    md: 'h-3.5',
    lg: 'h-5',
  };

  const isComplete = total > 0 && completed === total;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-semibold text-studio-200 flex items-center gap-2">
          {label}
          {isComplete && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-brand-emerald/20 text-brand-emerald border border-brand-emerald/40 font-bold uppercase tracking-wider">
              All Completed!
            </span>
          )}
        </span>
        <span className="font-bold text-white">
          <span className="text-brand-red font-black text-sm">{completed}</span> of{' '}
          <span className="text-studio-400">{total}</span> ({percentage}%)
        </span>
      </div>

      <div className={`w-full bg-studio-900 rounded-full overflow-hidden border border-studio-800 ${heightClasses[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isComplete
              ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/30'
              : 'bg-gradient-to-r from-red-700 via-brand-red to-rose-400 shadow-lg shadow-brand-red/30'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
