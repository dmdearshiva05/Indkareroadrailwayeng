export type UserRole = 'manager' | 'employee';

export type TaskCategory =
  | 'Opening'
  | 'Detailing'
  | 'Customer Handling'
  | 'Closing'
  | 'Admin/Social Media';

export interface Profile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar_url?: string;
  created_at?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  est_minutes: number;
  created_by?: string;
  created_at?: string;
}

export type AssignmentStatus = 'pending' | 'completed';

export interface Assignment {
  id: string;
  task_id: string;
  employee_id: string;
  date: string; // YYYY-MM-DD
  status: AssignmentStatus;
  completed_at: string | null;
  note: string | null;
  photo_url: string | null;
  manager_comment: string | null;
  created_at?: string;
  // Joined fields for convenience
  task?: Task;
  employee?: Profile;
}

export type RecurrenceFrequency = 'one-time' | 'daily' | 'weekly' | 'custom';

export interface RecurrenceRule {
  id: string;
  task_id: string;
  employee_id: string;
  frequency: RecurrenceFrequency;
  days_of_week: number[]; // 0=Sun, 1=Mon, ..., 6=Sat
  start_date: string;
  end_date: string | null;
  created_at?: string;
  task?: Task;
  employee?: Profile;
}
