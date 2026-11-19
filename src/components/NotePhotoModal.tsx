'use client';

import React, { useState } from 'react';
import { X, Camera, Image as ImageIcon, Check, Upload, Trash2 } from 'lucide-react';
import { Assignment } from '@/lib/types';

interface NotePhotoModalProps {
  assignment: Assignment | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, note: string | null, photoUrl: string | null) => void;
}

const PRESET_PHOTOS = [
  {
    name: 'Inspection Walk-Around',
    url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Foam Cannon Bath',
    url: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: '50/50 Paint Correction',
    url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Ceramic Curing Glow',
    url: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80',
  },
];

export default function NotePhotoModal({
  assignment,
  isOpen,
  onClose,
  onSave,
}: NotePhotoModalProps) {
  const [note, setNote] = useState<string>(assignment?.note || '');
  const [photoUrl, setPhotoUrl] = useState<string>(assignment?.photo_url || '');

  // Reset when opened
  React.useEffect(() => {
    if (assignment) {
      setNote(assignment.note || '');
      setPhotoUrl(assignment.photo_url || '');
    }
  }, [assignment]);

  if (!isOpen || !assignment) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(assignment.id, note || null, photoUrl || null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-studio-900 border border-studio-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-studio-800 bg-studio-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Task Note & Photo</h3>
              <p className="text-xs text-studio-400 truncate max-w-xs">
                {assignment.task?.title}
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
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          {/* Note Input */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Staff Note / Observation
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Car had heavy road grime and curb rash on passenger front wheel, needed 20 min extra decontamination..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-sm text-white placeholder-studio-600 outline-none transition-all resize-none"
            />
          </div>

          {/* Photo Section */}
          <div>
            <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-2">
              Attached Photo
            </label>

            {photoUrl ? (
              <div className="relative rounded-xl overflow-hidden border border-studio-700 aspect-video group">
                <img
                  src={photoUrl}
                  alt="Task verification"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotoUrl('')}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 hover:bg-red-600 text-white transition-colors"
                  title="Remove photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* File Upload Zone */}
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-studio-800 hover:border-brand-red rounded-xl cursor-pointer bg-studio-950/50 hover:bg-studio-950 transition-all text-center group">
                  <Upload className="w-7 h-7 text-studio-500 group-hover:text-brand-red transition-colors mb-2" />
                  <span className="text-sm font-medium text-studio-300">
                    Take a photo or upload from phone
                  </span>
                  <span className="text-xs text-studio-500 mt-0.5">
                    Supports JPG, PNG (camera capture)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* Quick Presets for Demo / Studio Sim */}
                <div>
                  <span className="text-[11px] font-semibold text-studio-500 uppercase tracking-wider block mb-1.5">
                    Or select studio sample photo:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_PHOTOS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPhotoUrl(preset.url)}
                        className="flex items-center gap-2 p-2 rounded-lg bg-studio-950 border border-studio-800 hover:border-studio-700 text-left transition-colors"
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-8 h-8 rounded object-cover flex-shrink-0"
                        />
                        <span className="text-xs text-studio-300 truncate">
                          {preset.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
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
              Save Note & Photo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
