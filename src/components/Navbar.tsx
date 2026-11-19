'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Flame, Shield, User, LogOut, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { isSupabaseConfigured } from '@/lib/supabaseClient';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, profiles, setCurrentUser } = useAppStore();

  if (!currentUser) return null;

  const isManager = currentUser.role === 'manager';

  const handleRoleSwitch = (profileId: string) => {
    const target = profiles.find((p) => p.id === profileId);
    if (target) {
      setCurrentUser(target);
      if (target.role === 'manager' && pathname.startsWith('/employee')) {
        router.push('/manager');
      } else if (target.role === 'employee' && pathname.startsWith('/manager')) {
        router.push('/employee');
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-studio-800 bg-studio-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link
              href={isManager ? '/manager' : '/employee'}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-red to-red-900 flex items-center justify-center shadow-lg shadow-brand-red/20 group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-wider text-white uppercase flex items-center gap-1.5">
                  Auto Artist <span className="text-brand-red">SOP</span>
                </span>
                <span className="text-[10px] tracking-widest text-studio-400 font-semibold uppercase -mt-1">
                  Studio Detailing Operations
                </span>
              </div>
            </Link>

            {/* Supabase Status Pill */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-studio-900 border border-studio-800 text-[11px] text-studio-400">
              <span
                className={`w-2 h-2 rounded-full ${
                  isSupabaseConfigured ? 'bg-brand-emerald animate-pulse' : 'bg-brand-amber'
                }`}
              />
              <span>{isSupabaseConfigured ? 'Supabase Live' : 'Demo Active'}</span>
            </div>
          </div>

          {/* Desktop Navigation for Manager */}
          {isManager && (
            <nav className="hidden lg:flex items-center gap-1 bg-studio-900/60 p-1 rounded-xl border border-studio-800">
              <Link
                href="/manager"
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/manager'
                    ? 'bg-brand-red text-white shadow'
                    : 'text-studio-400 hover:text-white hover:bg-studio-800'
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/manager/library"
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/manager/library'
                    ? 'bg-brand-red text-white shadow'
                    : 'text-studio-400 hover:text-white hover:bg-studio-800'
                }`}
              >
                Task Library
              </Link>
              <Link
                href="/manager/calendar"
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/manager/calendar'
                    ? 'bg-brand-red text-white shadow'
                    : 'text-studio-400 hover:text-white hover:bg-studio-800'
                }`}
              >
                Week Calendar
              </Link>
              <Link
                href="/manager/history"
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/manager/history'
                    ? 'bg-brand-red text-white shadow'
                    : 'text-studio-400 hover:text-white hover:bg-studio-800'
                }`}
              >
                History & CSV
              </Link>
              <Link
                href="/manager/team"
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === '/manager/team'
                    ? 'bg-brand-red text-white shadow'
                    : 'text-studio-400 hover:text-white hover:bg-studio-800'
                }`}
              >
                Staff Team
              </Link>
            </nav>
          )}

          {/* User Profile & Quick Switch */}
          <div className="flex items-center gap-3">
            {/* Quick Switch Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-studio-900 border border-studio-800 hover:border-studio-700 transition-colors text-left">
                <div className="w-7 h-7 rounded-lg bg-studio-800 flex items-center justify-center text-xs font-bold text-white border border-studio-700">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:flex flex-col text-xs leading-tight">
                  <span className="font-semibold text-white max-w-[120px] truncate">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] text-brand-red uppercase font-bold tracking-wider">
                    {currentUser.role}
                  </span>
                </div>
              </button>

              {/* Fast switcher popover on hover */}
              <div className="absolute right-0 mt-1 w-56 p-2 rounded-xl bg-studio-900 border border-studio-800 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="px-2 py-1 text-[11px] font-bold text-studio-400 uppercase tracking-wider">
                  Switch Active Role
                </div>
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleRoleSwitch(p.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-left text-xs transition-colors ${
                      currentUser.id === p.id
                        ? 'bg-brand-red/10 text-brand-red border border-brand-red/30 font-medium'
                        : 'text-studio-200 hover:bg-studio-800'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">{p.name}</span>
                      <span className="text-[10px] text-studio-400">{p.email}</span>
                    </div>
                    {currentUser.id === p.id && <CheckCircle2 className="w-3.5 h-3.5 text-brand-red" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={() => {
                logout();
                router.push('/');
              }}
              title="Sign Out"
              className="p-2 rounded-xl bg-studio-900 border border-studio-800 text-studio-400 hover:text-white hover:bg-studio-800 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
