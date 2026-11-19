'use client';

import { useState, useEffect, useCallback } from 'react';
import { Profile, Task, Assignment, AssignmentStatus, RecurrenceRule, UserRole, TaskCategory } from './types';
import { SEED_PROFILES, SEED_TASKS, getInitialAssignments, SEED_RECURRENCE_RULES, getRelativeDate } from './mockData';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const STORAGE_KEYS = {
  CURRENT_USER: 'auto_artist_sop_user',
  PROFILES: 'auto_artist_sop_profiles',
  TASKS: 'auto_artist_sop_tasks',
  ASSIGNMENTS: 'auto_artist_sop_assignments',
  RECURRENCE_RULES: 'auto_artist_sop_recurrence',
};

// Custom event for cross-component sync
const SYNC_EVENT = 'auto_artist_sop_sync';

export function triggerLocalSync() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SYNC_EVENT));
  }
}

// Storage helpers
function getStoredItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return defaultValue;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    triggerLocalSync();
  } catch (e) {
    console.error(`Error saving ${key} to localStorage:`, e);
  }
}

export function useAppStore() {
  const [currentUser, setCurrentUserState] = useState<Profile | null>(() => {
    return getStoredItem<Profile | null>(STORAGE_KEYS.CURRENT_USER, SEED_PROFILES[0]);
  });
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    return getStoredItem<Profile[]>(STORAGE_KEYS.PROFILES, SEED_PROFILES);
  });
  const [tasks, setTasks] = useState<Task[]>(() => {
    return getStoredItem<Task[]>(STORAGE_KEYS.TASKS, SEED_TASKS);
  });
  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    return getStoredItem<Assignment[]>(STORAGE_KEYS.ASSIGNMENTS, getInitialAssignments());
  });
  const [recurrenceRules, setRecurrenceRules] = useState<RecurrenceRule[]>(() => {
    return getStoredItem<RecurrenceRule[]>(STORAGE_KEYS.RECURRENCE_RULES, SEED_RECURRENCE_RULES);
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<Date>(new Date());

  // Synchronize state from storage or Supabase
  const loadData = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        setIsLoading(true);
        // Load tasks
        const { data: dbTasks } = await supabase.from('tasks').select('*');
        if (dbTasks && dbTasks.length > 0) setTasks(dbTasks);

        // Load profiles
        const { data: dbProfiles } = await supabase.from('profiles').select('*');
        if (dbProfiles && dbProfiles.length > 0) setProfiles(dbProfiles);

        // Load assignments
        const { data: dbAssignments } = await supabase.from('assignments').select('*');
        if (dbAssignments && dbAssignments.length > 0) setAssignments(dbAssignments);

        // Load recurrence
        const { data: dbRules } = await supabase.from('recurrence_rules').select('*');
        if (dbRules && dbRules.length > 0) setRecurrenceRules(dbRules);
      } catch (err) {
        console.warn('Supabase fetch failed, falling back to local state:', err);
      } finally {
        setIsLoading(false);
        setLastSyncTime(new Date());
      }
    } else {
      // Local fallback
      setCurrentUserState(getStoredItem<Profile | null>(STORAGE_KEYS.CURRENT_USER, SEED_PROFILES[0]));
      setProfiles(getStoredItem<Profile[]>(STORAGE_KEYS.PROFILES, SEED_PROFILES));
      setTasks(getStoredItem<Task[]>(STORAGE_KEYS.TASKS, SEED_TASKS));
      setAssignments(getStoredItem<Assignment[]>(STORAGE_KEYS.ASSIGNMENTS, getInitialAssignments()));
      setRecurrenceRules(getStoredItem<RecurrenceRule[]>(STORAGE_KEYS.RECURRENCE_RULES, SEED_RECURRENCE_RULES));
      setLastSyncTime(new Date());
    }
  }, []);

  // Listen for local and realtime changes
  useEffect(() => {
    const handleSync = () => {
      setCurrentUserState(getStoredItem<Profile | null>(STORAGE_KEYS.CURRENT_USER, SEED_PROFILES[0]));
      setProfiles(getStoredItem<Profile[]>(STORAGE_KEYS.PROFILES, SEED_PROFILES));
      setTasks(getStoredItem<Task[]>(STORAGE_KEYS.TASKS, SEED_TASKS));
      setAssignments(getStoredItem<Assignment[]>(STORAGE_KEYS.ASSIGNMENTS, getInitialAssignments()));
      setRecurrenceRules(getStoredItem<RecurrenceRule[]>(STORAGE_KEYS.RECURRENCE_RULES, SEED_RECURRENCE_RULES));
      setLastSyncTime(new Date());
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);

    // Supabase Realtime subscription
    let channel: any = null;
    if (isSupabaseConfigured && supabase) {
      channel = supabase
        .channel('sop-live-sync')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'assignments' }, (payload: any) => {
          loadData();
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, (payload: any) => {
          loadData();
        })
        .subscribe();
    }

    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
      if (channel && supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [loadData]);

  // Auth: Login
  const login = async (email: string, role?: UserRole) => {
    const cleanEmail = email.trim().toLowerCase();
    
    // Find profile
    let profile = profiles.find((p) => p.email.toLowerCase() === cleanEmail);
    if (!profile) {
      // Auto-create or select match
      const namePart = cleanEmail.split('@')[0];
      const assignedRole = role || (cleanEmail.includes('manager') ? 'manager' : 'employee');
      profile = {
        id: `usr-${Date.now()}`,
        name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
        role: assignedRole,
        email: cleanEmail,
        created_at: new Date().toISOString(),
      };
      const updatedProfiles = [...profiles, profile];
      setProfiles(updatedProfiles);
      setStoredItem(STORAGE_KEYS.PROFILES, updatedProfiles);
    }

    setCurrentUserState(profile);
    setStoredItem(STORAGE_KEYS.CURRENT_USER, profile);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').upsert(profile);
      } catch (e) {
        console.warn('Could not sync user to Supabase:', e);
      }
    }

    return profile;
  };

  const logout = () => {
    setCurrentUserState(null);
    setStoredItem(STORAGE_KEYS.CURRENT_USER, null);
    if (isSupabaseConfigured && supabase) {
      supabase.auth.signOut();
    }
  };

  const setCurrentUser = (user: Profile | null) => {
    setCurrentUserState(user);
    setStoredItem(STORAGE_KEYS.CURRENT_USER, user);
  };

  // Staff creation by manager
  const createEmployee = async (name: string, email: string, role: UserRole = 'employee') => {
    const newProfile: Profile = {
      id: `usr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      created_at: new Date().toISOString(),
    };

    const updated = [...profiles, newProfile];
    setProfiles(updated);
    setStoredItem(STORAGE_KEYS.PROFILES, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').insert(newProfile);
      } catch (err) {
        console.error('Supabase profile creation error:', err);
      }
    }

    return newProfile;
  };

  // Task Library actions
  const createTask = async (taskData: Omit<Task, 'id' | 'created_at'>) => {
    const newTask: Task = {
      ...taskData,
      id: `tsk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      created_at: new Date().toISOString(),
    };

    const updated = [newTask, ...tasks];
    setTasks(updated);
    setStoredItem(STORAGE_KEYS.TASKS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('tasks').insert(newTask);
      } catch (err) {
        console.error('Supabase task insert error:', err);
      }
    }

    return newTask;
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
    setTasks(updated);
    setStoredItem(STORAGE_KEYS.TASKS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('tasks').update(updates).eq('id', id);
      } catch (err) {
        console.error('Supabase task update error:', err);
      }
    }
  };

  const deleteTask = async (id: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    // Also remove associated assignments
    const updatedAssignments = assignments.filter((a) => a.task_id !== id);
    
    setTasks(updatedTasks);
    setAssignments(updatedAssignments);
    setStoredItem(STORAGE_KEYS.TASKS, updatedTasks);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updatedAssignments);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('tasks').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase task delete error:', err);
      }
    }
  };

  // Assignment actions
  const assignTask = async (params: {
    taskId: string;
    employeeId: string;
    startDate: string;
    endDate?: string;
    repeatOption: 'one-time' | 'daily' | 'weekly' | 'custom';
    selectedDays?: number[]; // [0..6]
  }) => {
    const { taskId, employeeId, startDate, endDate, repeatOption, selectedDays = [] } = params;

    const newAssignments: Assignment[] = [];
    const start = new Date(startDate + 'T00:00:00');
    const end = endDate ? new Date(endDate + 'T00:00:00') : new Date(startDate + 'T00:00:00');

    // Generate dates based on recurrence
    let current = new Date(start);
    const limit = repeatOption === 'one-time' ? new Date(start) : (endDate ? end : new Date(start.getTime() + 14 * 86400000));

    while (current <= limit) {
      const dateStr = current.toISOString().split('T')[0];
      const dayOfWeek = current.getDay();

      let shouldAssign = false;
      if (repeatOption === 'one-time') {
        shouldAssign = true;
      } else if (repeatOption === 'daily') {
        shouldAssign = true;
      } else if (repeatOption === 'weekly' || repeatOption === 'custom') {
        shouldAssign = selectedDays.includes(dayOfWeek);
      }

      if (shouldAssign) {
        // Check if assignment already exists
        const exists = assignments.some(
          (a) => a.task_id === taskId && a.employee_id === employeeId && a.date === dateStr
        );

        if (!exists) {
          const assignment: Assignment = {
            id: `asg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            task_id: taskId,
            employee_id: employeeId,
            date: dateStr,
            status: 'pending',
            completed_at: null,
            note: null,
            photo_url: null,
            manager_comment: null,
            created_at: new Date().toISOString(),
          };
          newAssignments.push(assignment);
        }
      }

      current.setDate(current.getDate() + 1);
      if (repeatOption === 'one-time') break;
    }

    // Save recurrence rule if repeated
    if (repeatOption !== 'one-time') {
      const rule: RecurrenceRule = {
        id: `rec-${Date.now()}`,
        task_id: taskId,
        employee_id: employeeId,
        frequency: repeatOption,
        days_of_week: selectedDays,
        start_date: startDate,
        end_date: endDate || null,
        created_at: new Date().toISOString(),
      };
      const updatedRules = [...recurrenceRules, rule];
      setRecurrenceRules(updatedRules);
      setStoredItem(STORAGE_KEYS.RECURRENCE_RULES, updatedRules);

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from('recurrence_rules').insert(rule);
        } catch (e) {
          console.warn('Supabase recurrence rule error:', e);
        }
      }
    }

    if (newAssignments.length > 0) {
      const updatedAssignments = [...newAssignments, ...assignments];
      setAssignments(updatedAssignments);
      setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updatedAssignments);

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from('assignments').insert(newAssignments);
        } catch (err) {
          console.error('Supabase assignment insert error:', err);
        }
      }
    }

    return newAssignments;
  };

  // Toggle completion
  const toggleAssignmentStatus = async (id: string) => {
    const existing = assignments.find((a) => a.id === id);
    if (!existing) return;

    const newStatus: AssignmentStatus = existing.status === 'completed' ? 'pending' : 'completed';
    const completedAt = newStatus === 'completed' ? new Date().toISOString() : null;

    const updated: Assignment[] = assignments.map((a) =>
      a.id === id
        ? {
            ...a,
            status: newStatus,
            completed_at: completedAt,
          }
        : a
    );

    setAssignments(updated);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from('assignments')
          .update({
            status: newStatus,
            completed_at: completedAt,
          })
          .eq('id', id);
      } catch (err) {
        console.error('Supabase toggle error:', err);
      }
    }
  };

  // Add/edit note and photo
  const updateAssignmentNoteAndPhoto = async (
    id: string,
    note: string | null,
    photoUrl: string | null
  ) => {
    const updated: Assignment[] = assignments.map((a) =>
      a.id === id
        ? {
            ...a,
            note: note ? note.trim() : null,
            photo_url: photoUrl || a.photo_url,
          }
        : a
    );

    setAssignments(updated);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from('assignments')
          .update({
            note: note ? note.trim() : null,
            photo_url: photoUrl,
          })
          .eq('id', id);
      } catch (err) {
        console.error('Supabase note update error:', err);
      }
    }
  };

  // Add manager comment
  const addManagerComment = async (id: string, comment: string) => {
    const updated: Assignment[] = assignments.map((a) =>
      a.id === id
        ? {
            ...a,
            manager_comment: comment.trim() || null,
          }
        : a
    );

    setAssignments(updated);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from('assignments')
          .update({
            manager_comment: comment.trim() || null,
          })
          .eq('id', id);
      } catch (err) {
        console.error('Supabase comment update error:', err);
      }
    }
  };

  // Move assignment date (Drag & Drop or quick reschedule)
  const moveAssignmentDate = async (id: string, newDate: string) => {
    const updated: Assignment[] = assignments.map((a) =>
      a.id === id
        ? {
            ...a,
            date: newDate,
          }
        : a
    );

    setAssignments(updated);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('assignments').update({ date: newDate }).eq('id', id);
      } catch (err) {
        console.error('Supabase move date error:', err);
      }
    }
  };

  // Delete assignment
  const deleteAssignment = async (id: string) => {
    const updated = assignments.filter((a) => a.id !== id);
    setAssignments(updated);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, updated);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('assignments').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase delete assignment error:', err);
      }
    }
  };

  // Reset demo data
  const resetToSeedData = () => {
    setCurrentUserState(SEED_PROFILES[0]);
    setProfiles(SEED_PROFILES);
    setTasks(SEED_TASKS);
    const initial = getInitialAssignments();
    setAssignments(initial);
    setRecurrenceRules(SEED_RECURRENCE_RULES);

    setStoredItem(STORAGE_KEYS.CURRENT_USER, SEED_PROFILES[0]);
    setStoredItem(STORAGE_KEYS.PROFILES, SEED_PROFILES);
    setStoredItem(STORAGE_KEYS.TASKS, SEED_TASKS);
    setStoredItem(STORAGE_KEYS.ASSIGNMENTS, initial);
    setStoredItem(STORAGE_KEYS.RECURRENCE_RULES, SEED_RECURRENCE_RULES);
  };

  // Enrich assignments with task & employee objects
  const enrichedAssignments: Assignment[] = assignments.map((a) => ({
    ...a,
    task: tasks.find((t) => t.id === a.task_id),
    employee: profiles.find((p) => p.id === a.employee_id),
  }));

  return {
    currentUser,
    profiles,
    tasks,
    assignments: enrichedAssignments,
    recurrenceRules,
    isLoading,
    lastSyncTime,
    login,
    logout,
    setCurrentUser,
    createEmployee,
    createTask,
    updateTask,
    deleteTask,
    assignTask,
    toggleAssignmentStatus,
    updateAssignmentNoteAndPhoto,
    addManagerComment,
    moveAssignmentDate,
    deleteAssignment,
    resetToSeedData,
    refresh: loadData,
  };
}
