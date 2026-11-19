'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  UserPlus,
  ShieldCheck,
  User,
  Mail,
  Check,
  Lock,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { UserRole } from '@/lib/types';

export default function TeamPage() {
  const router = useRouter();
  const { currentUser, profiles, createEmployee } = useAppStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('Staff@123');
  const [role, setRole] = useState<UserRole>('employee');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (!currentUser) router.push('/');
  }, [currentUser, router]);

  if (!currentUser) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSuccess(false);

    if (!name.trim() || !email.trim()) {
      setError('Name and Email are required.');
      return;
    }

    try {
      await createEmployee(name, email, role);
      setIsSuccess(true);
      setName('');
      setEmail('');
      setTimeout(() => setIsSuccess(false), 4000);
    } catch (err: any) {
      setError(err?.message || 'Failed to create team member.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-brand-red" />
            <span className="text-xs font-black uppercase tracking-widest text-brand-red">
              Detailing Studio Roster
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Studio Staff & Team Management
          </h1>
          <p className="text-xs text-studio-400 mt-1">
            Add new paint correction technicians, interior specialists, and studio managers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Employee Account Form */}
        <div className="lg:col-span-1 bg-studio-900 border border-studio-800 rounded-3xl p-6 shadow-xl h-fit">
          <div className="flex items-center gap-2.5 pb-4 border-b border-studio-800 mb-5">
            <div className="w-9 h-9 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Add Team Member</h3>
              <p className="text-xs text-studio-400">Create login credentials</p>
            </div>
          </div>

          <form onSubmit={handleCreate} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-800 text-xs text-red-300">
                {error}
              </div>
            )}

            {isSuccess && (
              <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-800 text-xs text-emerald-300 flex items-center gap-2">
                <Check className="w-4 h-4" /> Account created successfully!
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-studio-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mike Ross"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 text-sm text-white focus:border-brand-red outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                Studio Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-studio-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="mike@autoartist.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 text-sm text-white focus:border-brand-red outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                Default Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-studio-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-studio-950 border border-studio-800 text-sm text-white focus:border-brand-red outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-studio-300 uppercase tracking-wider mb-1.5">
                Account Role
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('employee')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                    role === 'employee'
                      ? 'bg-brand-red text-white border-brand-red shadow'
                      : 'bg-studio-950 border-studio-800 text-studio-400'
                  }`}
                >
                  Employee
                </button>
                <button
                  type="button"
                  onClick={() => setRole('manager')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                    role === 'manager'
                      ? 'bg-brand-red text-white border-brand-red shadow'
                      : 'bg-studio-950 border-studio-800 text-studio-400'
                  }`}
                >
                  Manager
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-red hover:bg-red-600 text-white font-bold text-sm shadow-xl shadow-brand-red/25 transition-all mt-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          </form>
        </div>

        {/* Staff Roster List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-red" />
              <span>Active Studio Roster</span>
            </h3>
            <span className="text-xs text-studio-400">{profiles.length} team members</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profiles.map((profile) => {
              const isManager = profile.role === 'manager';
              return (
                <div
                  key={profile.id}
                  className="bg-studio-900 border border-studio-800 rounded-2xl p-5 shadow-lg flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-sm font-black ${
                        isManager
                          ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
                          : 'bg-studio-800 text-studio-200 border border-studio-700'
                      }`}
                    >
                      {profile.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{profile.name}</h4>
                      <p className="text-xs text-studio-400">{profile.email}</p>
                      <span className="text-[10px] text-studio-500 font-mono mt-0.5 block">
                        ID: {profile.id.substring(0, 10)}...
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      isManager
                        ? 'bg-brand-red/10 text-brand-red border border-brand-red/30'
                        : 'bg-studio-950 text-studio-300 border border-studio-800'
                    }`}
                  >
                    {profile.role}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
