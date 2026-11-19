'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Users, Shield, User, RefreshCw, Sparkles, Check } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function QuickRoleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, profiles, setCurrentUser, resetToSeedData } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  // If user is not logged in or on landing page, still show floating helper for instant test login
  const handleSelect = (profile: any) => {
    setCurrentUser(profile);
    if (profile.role === 'manager') {
      router.push('/manager');
    } else {
      router.push('/employee');
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 z-40">
      <div className="relative">
        {/* Toggle Floating Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-studio-900/95 hover:bg-studio-800 border border-brand-red/50 hover:border-brand-red text-white shadow-xl shadow-brand-red/20 backdrop-blur-md transition-all text-xs font-bold"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse" />
          <span>Switch Account</span>
          <Users className="w-4 h-4 text-brand-red" />
        </button>

        {/* Popover */}
        {isOpen && (
          <div className="absolute bottom-12 right-0 w-72 bg-studio-900 border border-studio-800 rounded-2xl shadow-2xl p-3 space-y-2 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-studio-800">
              <span className="text-[11px] font-bold text-studio-400 uppercase tracking-wider">
                Instant Account Switcher
              </span>
              <button
                onClick={() => {
                  if (confirm('Reset all assignments, tasks and accounts to original seed data?')) {
                    resetToSeedData();
                    setIsOpen(false);
                  }
                }}
                className="text-[10px] text-studio-500 hover:text-brand-red flex items-center gap-1 transition-colors"
                title="Reset demo state"
              >
                <RefreshCw className="w-3 h-3" /> Reset Demo
              </button>
            </div>

            <div className="space-y-1.5">
              {profiles.map((p) => {
                const isActive = currentUser?.id === p.id;
                const isManager = p.role === 'manager';

                return (
                  <button
                    key={p.id}
                    onClick={() => handleSelect(p)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-brand-red/15 border border-brand-red/40 text-white font-semibold'
                        : 'bg-studio-950/80 hover:bg-studio-800/80 border border-studio-800/80 text-studio-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                          isManager
                            ? 'bg-brand-red text-white'
                            : 'bg-studio-800 text-studio-300 border border-studio-700'
                        }`}
                      >
                        {isManager ? <Shield className="w-4 h-4" /> : <User className="w-4 h-4" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white leading-tight">
                          {p.name}
                        </span>
                        <span className="text-[10px] text-studio-400 capitalize">
                          {p.role} &bull; {p.email.split('@')[0]}
                        </span>
                      </div>
                    </div>
                    {isActive && <Check className="w-4 h-4 text-brand-red" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-1 text-[10px] text-studio-500 text-center">
              Testing: assign as Manager, switch to Employee to tick!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
