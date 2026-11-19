'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Calendar, History, Users, CheckSquare } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function BottomNav() {
  const pathname = usePathname();
  const { currentUser } = useAppStore();

  if (!currentUser) return null;

  const isManager = currentUser.role === 'manager';

  if (!isManager) {
    // Employee bottom navigation
    return (
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-studio-950/95 border-t border-studio-800 backdrop-blur-md px-6 py-2.5">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Link
            href="/employee"
            className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition-colors ${
              pathname === '/employee'
                ? 'text-brand-red font-semibold'
                : 'text-studio-400 hover:text-white'
            }`}
          >
            <CheckSquare className="w-5 h-5" />
            <span className="text-[11px]">Today&apos;s Tasks</span>
          </Link>
        </div>
      </div>
    );
  }

  // Manager bottom navigation
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-studio-950/95 border-t border-studio-800 backdrop-blur-md px-3 py-2">
      <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
        <Link
          href="/manager"
          className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
            pathname === '/manager'
              ? 'text-brand-red bg-brand-red/10 font-bold'
              : 'text-studio-400 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px]">Live</span>
        </Link>
        <Link
          href="/manager/library"
          className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
            pathname === '/manager/library'
              ? 'text-brand-red bg-brand-red/10 font-bold'
              : 'text-studio-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px]">SOPs</span>
        </Link>
        <Link
          href="/manager/calendar"
          className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
            pathname === '/manager/calendar'
              ? 'text-brand-red bg-brand-red/10 font-bold'
              : 'text-studio-400 hover:text-white'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px]">Week</span>
        </Link>
        <Link
          href="/manager/history"
          className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
            pathname === '/manager/history'
              ? 'text-brand-red bg-brand-red/10 font-bold'
              : 'text-studio-400 hover:text-white'
          }`}
        >
          <History className="w-5 h-5" />
          <span className="text-[10px]">History</span>
        </Link>
        <Link
          href="/manager/team"
          className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${
            pathname === '/manager/team'
              ? 'text-brand-red bg-brand-red/10 font-bold'
              : 'text-studio-400 hover:text-white'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px]">Team</span>
        </Link>
      </div>
    </div>
  );
}
