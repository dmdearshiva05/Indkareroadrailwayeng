'use client';

import React, { useState } from 'react';
import {
  Check,
  Clock,
  MessageSquare,
  Camera,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Calendar,
  ShieldCheck,
  User,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { Assignment } from '@/lib/types';
import { getCategoryBadge, isTaskOverdue, formatDateLabel } from '@/lib/utils';
import { getRelativeDate } from '@/lib/mockData';

interface TaskCardProps {
  assignment: Assignment;
  isManager?: boolean;
  onToggleStatus: (id: string) => void;
  onOpenNotePhoto?: (assignment: Assignment) => void;
  onOpenManagerComment?: (assignment: Assignment) => void;
  onDeleteAssignment?: (id: string) => void;
  onReschedule?: (assignment: Assignment) => void;
}

export default function TaskCard({
  assignment,
  isManager = false,
  onToggleStatus,
  onOpenNotePhoto,
  onOpenManagerComment,
  onDeleteAssignment,
  onReschedule,
}: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showPhotoModal, setShowPhotoModal] = useState<boolean>(false);

  const todayStr = getRelativeDate(0);
  const isOverdue = isTaskOverdue(assignment, todayStr);
  const isCompleted = assignment.status === 'completed';

  const category = assignment.task?.category || 'Detailing';
  const badgeStyle = getCategoryBadge(category);

  return (
    <>
      <div
        className={`group relative rounded-2xl border transition-all duration-200 overflow-hidden ${
          isCompleted
            ? 'bg-studio-950/70 border-emerald-950/60 shadow-sm'
            : isOverdue
            ? 'bg-studio-900 border-red-900/60 shadow-md shadow-red-950/30'
            : 'bg-studio-900/90 border-studio-800 hover:border-studio-700 shadow-md'
        }`}
      >
        {/* Overdue Banner if applicable */}
        {isOverdue && !isCompleted && (
          <div className="bg-red-950/90 border-b border-red-900/50 px-3.5 py-1 flex items-center justify-between text-[11px] text-red-300 font-semibold tracking-wide">
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              OVERDUE &bull; Scheduled for {formatDateLabel(assignment.date)}
            </span>
            <span className="uppercase text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-red-900/50 text-red-200">
              Action Required
            </span>
          </div>
        )}

        <div className="p-4 sm:p-5 flex items-start gap-3.5">
          {/* Big Tap-Friendly Mobile Checkbox */}
          <button
            type="button"
            onClick={() => onToggleStatus(assignment.id)}
            className={`mt-0.5 w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
              isCompleted
                ? 'bg-brand-emerald text-white shadow-lg shadow-brand-emerald/30 scale-100'
                : 'border-2 border-studio-600 hover:border-brand-red bg-studio-950/80 text-transparent hover:text-studio-600'
            }`}
            aria-label={isCompleted ? 'Mark task as incomplete' : 'Mark task as complete'}
          >
            <Check className="w-5 h-5 stroke-[3]" />
          </button>

          {/* Task Info & Details */}
          <div className="flex-1 min-w-0">
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
                {category}
              </span>

              {/* Est Duration */}
              <span className="inline-flex items-center gap-1 text-[11px] text-studio-400 font-medium">
                <Clock className="w-3 h-3 text-studio-500" />
                {assignment.task?.est_minutes || 30} min
              </span>

              {/* Employee badge if Manager is viewing */}
              {isManager && assignment.employee && (
                <span className="inline-flex items-center gap-1 text-[11px] text-studio-300 font-medium bg-studio-950 px-2 py-0.5 rounded-md border border-studio-800">
                  <User className="w-3 h-3 text-brand-red" />
                  {assignment.employee.name}
                </span>
              )}

              {/* Completion Timestamp */}
              {isCompleted && assignment.completed_at && (
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium ml-auto">
                  <Check className="w-3 h-3" />
                  {new Date(assignment.completed_at).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              )}
            </div>

            {/* Title */}
            <h4
              onClick={() => setIsExpanded(!isExpanded)}
              className={`text-base font-bold cursor-pointer transition-colors ${
                isCompleted
                  ? 'text-studio-400 line-through decoration-studio-600'
                  : 'text-white hover:text-brand-redLight'
              }`}
            >
              {assignment.task?.title || 'SOP Procedure'}
            </h4>

            {/* Description preview */}
            {assignment.task?.description && (
              <p className="mt-1 text-xs text-studio-400 line-clamp-2 leading-relaxed">
                {assignment.task.description}
              </p>
            )}

            {/* Badges for Attached Notes, Photos, or Manager Comments */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {assignment.note && (
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-studio-950 border border-studio-800 text-[11px] text-amber-300 font-medium hover:border-amber-700/50 transition-colors"
                >
                  <MessageSquare className="w-3 h-3 text-amber-400" />
                  <span>Tech Note</span>
                </button>
              )}

              {assignment.photo_url && (
                <button
                  type="button"
                  onClick={() => setShowPhotoModal(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-studio-950 border border-studio-800 text-[11px] text-sky-300 font-medium hover:border-sky-700/50 transition-colors"
                >
                  <Camera className="w-3 h-3 text-sky-400" />
                  <span>Photo Attached</span>
                </button>
              )}

              {assignment.manager_comment && (
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-red/10 border border-brand-red/30 text-[11px] text-brand-redLight font-medium"
                >
                  <ShieldCheck className="w-3 h-3 text-brand-red" />
                  <span>Manager Feedback</span>
                </button>
              )}
            </div>

            {/* Expanded Content Drawer */}
            {isExpanded && (
              <div className="mt-3.5 pt-3 border-t border-studio-800/80 space-y-2.5 text-xs animate-in fade-in duration-150">
                {/* Full Description */}
                {assignment.task?.description && (
                  <div className="text-studio-300 bg-studio-950 p-2.5 rounded-xl border border-studio-800/60 leading-relaxed">
                    <span className="font-semibold text-studio-500 uppercase text-[10px] tracking-wider block mb-1">
                      Checklist / SOP Instructions:
                    </span>
                    {assignment.task.description}
                  </div>
                )}

                {/* Full Note */}
                {assignment.note && (
                  <div className="text-amber-200 bg-amber-950/20 border border-amber-900/40 p-2.5 rounded-xl">
                    <span className="font-semibold text-amber-500 uppercase text-[10px] tracking-wider flex items-center gap-1 mb-1">
                      <MessageSquare className="w-3 h-3" /> Tech Note:
                    </span>
                    &ldquo;{assignment.note}&rdquo;
                  </div>
                )}

                {/* Attached Photo Preview */}
                {assignment.photo_url && (
                  <div className="bg-studio-950 p-2.5 rounded-xl border border-studio-800">
                    <span className="font-semibold text-studio-500 uppercase text-[10px] tracking-wider flex items-center gap-1 mb-1.5">
                      <Camera className="w-3 h-3 text-sky-400" /> Attached Photo:
                    </span>
                    <div
                      onClick={() => setShowPhotoModal(true)}
                      className="relative rounded-lg overflow-hidden border border-studio-700/60 aspect-video max-h-48 cursor-pointer group"
                    >
                      <img
                        src={assignment.photo_url}
                        alt="Task Attachment"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1">
                        <ExternalLink className="w-4 h-4" /> Click to enlarge
                      </div>
                    </div>
                  </div>
                )}

                {/* Manager Comment */}
                {assignment.manager_comment && (
                  <div className="text-brand-redLight bg-brand-red/10 border border-brand-red/30 p-2.5 rounded-xl">
                    <span className="font-semibold text-brand-red uppercase text-[10px] tracking-wider flex items-center gap-1 mb-1">
                      <ShieldCheck className="w-3 h-3" /> Manager Review:
                    </span>
                    &ldquo;{assignment.manager_comment}&rdquo;
                  </div>
                )}
              </div>
            )}

            {/* Bottom Actions Row */}
            <div className="mt-3 pt-2.5 border-t border-studio-800/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                {/* Note / Photo Button */}
                {onOpenNotePhoto && (
                  <button
                    type="button"
                    onClick={() => onOpenNotePhoto(assignment)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-studio-950 hover:bg-studio-800 border border-studio-800 text-studio-300 font-medium transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5 text-brand-red" />
                    <span>{assignment.note || assignment.photo_url ? 'Edit Note/Photo' : '+ Note / Photo'}</span>
                  </button>
                )}

                {/* Manager Comment Button */}
                {isManager && onOpenManagerComment && (
                  <button
                    type="button"
                    onClick={() => onOpenManagerComment(assignment)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-red/10 hover:bg-brand-red/20 border border-brand-red/30 text-brand-redLight font-medium transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{assignment.manager_comment ? 'Edit Comment' : '+ Comment'}</span>
                  </button>
                )}
              </div>

              {/* Toggle expand button */}
              <div className="flex items-center gap-1.5">
                {isManager && onDeleteAssignment && (
                  <button
                    type="button"
                    onClick={() => onDeleteAssignment(assignment.id)}
                    className="p-1.5 text-studio-500 hover:text-red-400 transition-colors"
                    title="Delete Assignment"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1.5 text-studio-400 hover:text-white transition-colors"
                  title={isExpanded ? 'Collapse' : 'Expand details'}
                >
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Enlarge Lightbox */}
      {showPhotoModal && assignment.photo_url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setShowPhotoModal(false)}
        >
          <div className="relative max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden border border-studio-700 bg-studio-950 p-2">
            <img
              src={assignment.photo_url}
              alt="Full size SOP verification"
              className="max-h-[80vh] w-auto rounded-xl object-contain mx-auto"
            />
            <div className="p-3 text-center text-xs text-studio-300">
              {assignment.task?.title} &bull; {assignment.employee?.name}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
