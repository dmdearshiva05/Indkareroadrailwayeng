'use client';

import React, { useState } from 'react';
import { X, MessageSquare, Check, ShieldCheck } from 'lucide-react';
import { Assignment } from '@/lib/types';

interface ManagerCommentModalProps {
  assignment: Assignment | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, comment: string) => void;
}

export default function ManagerCommentModal({
  assignment,
  isOpen,
  onClose,
  onSave,
}: ManagerCommentModalProps) {
  const [comment, setComment] = useState<string>(assignment?.manager_comment || '');

  React.useEffect(() => {
    if (assignment) {
      setComment(assignment.manager_comment || '');
    }
  }, [assignment]);

  if (!isOpen || !assignment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(assignment.id, comment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-studio-900 border border-studio-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-studio-800 bg-studio-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Manager Review & Comment</h3>
              <p className="text-xs text-studio-400">
                Staff: {assignment.employee?.name || 'Assigned Tech'}
              </p>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Employee Note Preview if present */}
          {assignment.note && (
            <div className="p-3 rounded-xl bg-studio-950 border border-studio-800 text-xs">
              <span className="text-studio-500 font-semibold uppercase tracking-wider block mb-1">
                Employee&apos;s Submitted Note:
              </span>
              <p className="text-studio-200 italic">&ldquo;{assignment.note}&rdquo;</p>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Manager Instructions / Feedback
            </label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="e.g. Excellent intake walk-around. Please use 1-step finishing polish on the hood..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white placeholder-studio-600 outline-none transition-all resize-none"
            />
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
              Submit Comment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
