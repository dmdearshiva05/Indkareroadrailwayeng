-- ==============================================================================
-- AUTO ARTIST SOP - SUPABASE DATABASE SCHEMA & RLS POLICIES
-- Car Detailing Studio SOP & Daily Task Management System
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE (Stores user roles: manager or employee)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role text not null check (role in ('manager', 'employee')),
  email text not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 2. TASKS TABLE (SOP Master Library)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null check (category in ('Opening', 'Detailing', 'Customer Handling', 'Closing', 'Admin/Social Media')),
  est_minutes integer default 30 not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 3. RECURRENCE RULES TABLE
create table if not exists public.recurrence_rules (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  employee_id uuid not null references public.profiles(id) on delete cascade,
  frequency text not null check (frequency in ('one-time', 'daily', 'weekly', 'custom')),
  days_of_week integer[] default '{}', -- 0=Sun, 1=Mon, ..., 6=Sat
  start_date date not null default current_date,
  end_date date,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

-- 4. ASSIGNMENTS TABLE (Daily instances of SOP tasks assigned to staff)
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  employee_id uuid not null references public.profiles(id) on delete cascade,
  date date not null default current_date,
  status text not null default 'pending' check (status in ('pending', 'completed')),
  completed_at timestamptz,
  note text,
  photo_url text,
  manager_comment text,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  unique (task_id, employee_id, date)
);

-- Create indexes for performance
create index if not exists idx_assignments_date on public.assignments(date);
create index if not exists idx_assignments_employee on public.assignments(employee_id);
create index if not exists idx_assignments_status on public.assignments(status);
create index if not exists idx_tasks_category on public.tasks(category);

-- ==============================================================================
-- REALTIME SUBSCRIPTIONS SETUP
-- Enable Realtime for assignments and tasks tables so dashboards update live
-- ==============================================================================
alter publication supabase_realtime add table public.assignments;
alter publication supabase_realtime add table public.tasks;

-- ==============================================================================
-- STORAGE BUCKET FOR SOP TASK ATTACHMENTS & PHOTOS
-- ==============================================================================
insert into storage.buckets (id, name, public)
values ('sop-photos', 'sop-photos', true)
on conflict (id) do nothing;

create policy "Public Access to SOP Photos"
  on storage.objects for select
  using ( bucket_id = 'sop-photos' );

create policy "Authenticated Users can upload SOP Photos"
  on storage.objects for insert
  with check ( bucket_id = 'sop-photos' and auth.role() = 'authenticated' );

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================
alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.recurrence_rules enable row level security;
alter table public.assignments enable row level security;

-- Helper security definer function to check if current authenticated user is a manager
create or replace function public.is_manager()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'manager'
  );
$$;

-- PROFILES POLICIES
create policy "Authenticated users can read all profiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Managers can insert and update profiles"
  on public.profiles for all
  to authenticated
  using (public.is_manager())
  with check (public.is_manager());

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- TASKS POLICIES
create policy "Authenticated users can read tasks"
  on public.tasks for select
  to authenticated
  using (true);

create policy "Only managers can create/update/delete tasks"
  on public.tasks for all
  to authenticated
  using (public.is_manager())
  with check (public.is_manager());

-- RECURRENCE RULES POLICIES
create policy "Users can read recurrence rules"
  on public.recurrence_rules for select
  to authenticated
  using (public.is_manager() or employee_id = auth.uid());

create policy "Only managers can manage recurrence rules"
  on public.recurrence_rules for all
  to authenticated
  using (public.is_manager())
  with check (public.is_manager());

-- ASSIGNMENTS POLICIES
create policy "Employees read own assignments; managers read all"
  on public.assignments for select
  to authenticated
  using (public.is_manager() or employee_id = auth.uid());

create policy "Managers can insert any assignment"
  on public.assignments for insert
  to authenticated
  with check (public.is_manager());

create policy "Managers can delete assignments"
  on public.assignments for delete
  to authenticated
  using (public.is_manager());

create policy "Managers and assigned employees can update assignments"
  on public.assignments for update
  to authenticated
  using (public.is_manager() or employee_id = auth.uid())
  with check (
    -- If manager, can update anything including manager_comment
    public.is_manager() or 
    -- If employee, can update their own status, completed_at, note, photo_url
    (employee_id = auth.uid())
  );

-- ==============================================================================
-- AUTOMATIC PROFILE TRIGGER ON USER SIGNUP
-- ==============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
declare
  default_role text;
  user_name text;
begin
  default_role := coalesce(new.raw_user_meta_data->>'role', 'employee');
  user_name := coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1));
  
  insert into public.profiles (id, name, role, email)
  values (new.id, user_name, default_role, new.email)
  on conflict (id) do update set
    name = excluded.name,
    role = excluded.role,
    email = excluded.email;
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ==============================================================================
-- RECURRING TASK GENERATOR FUNCTION
-- Can be called via Supabase pg_cron or from frontend trigger
-- ==============================================================================
create or replace function public.generate_daily_assignments(p_date date default current_date)
returns integer
language plpgsql
security definer
as $$
declare
  curr_day integer;
  inserted_count integer := 0;
  rule record;
begin
  -- 0=Sunday, 1=Monday ... 6=Saturday
  curr_day := extract(dow from p_date)::integer;

  for rule in
    select * from public.recurrence_rules
    where start_date <= p_date
      and (end_date is null or end_date >= p_date)
  loop
    -- Check frequency condition
    if (rule.frequency = 'daily') or
       (rule.frequency = 'weekly' and curr_day = any(rule.days_of_week)) or
       (rule.frequency = 'custom' and curr_day = any(rule.days_of_week)) or
       (rule.frequency = 'one-time' and rule.start_date = p_date)
    then
      insert into public.assignments (task_id, employee_id, date, status)
      values (rule.task_id, rule.employee_id, p_date, 'pending')
      on conflict (task_id, employee_id, date) do nothing;
      
      inserted_count := inserted_count + 1;
    end if;
  end loop;

  return inserted_count;
end;
$$;

-- ==============================================================================
-- SEED DATA (Car Detailing Studio Standard Operating Procedures)
-- ==============================================================================

-- 10 Core SOP tasks for Auto Artist Detailing Studio
insert into public.tasks (title, description, category, est_minutes) values
  ('Open studio & inspect bays', 'Turn on main breaker, test floodlights, check bay drainage grates for debris, verify ventilation fans are operational.', 'Opening', 20),
  ('Pressure washer & foam station inspection', 'Check water inlet pressure, check inline filters, verify DI resin tank purity (TDS < 5 ppm), replenish active snow foam concentrate.', 'Opening', 15),
  ('Customer vehicle intake walk-around', 'Perform high-res digital vehicle walk-around under 4500K LED inspection lights, photograph pre-existing paint chips/scratches, document odometer and fuel level.', 'Customer Handling', 20),
  ('Pre-wash decontamination & iron fallout bath', 'Apply pH-neutral citrus pre-cleaner, rinse, apply iron fallout decon gel, dwell for 4 mins, power rinse door jambs and wheel wells.', 'Detailing', 45),
  ('Two-bucket contact wash & wheel deep clean', 'Safe two-bucket wash with grit guards and ultra-soft microfiber mitts. Clean wheel barrels, brake calipers, and exhaust tips using dedicated woolies.', 'Detailing', 60),
  ('Paint thickness gauge readings & masking', 'Measure paint thickness across all metal panels using digital gauge (note in vehicle report). Mask off rubber trim, plastics, emblems with 3M precision tape.', 'Detailing', 30),
  ('Multi-stage paint correction & polish', 'Heavy cut compounding on swirl marks followed by micro-finish jewel polish with dual-action rotary polisher. Inspect with Scangrip multi-color CRI lights.', 'Detailing', 120),
  ('Ceramic coating application & IR curing', 'Wipe down paint with 50% IPA panel wipe. Apply 9H ceramic coating panel by panel with cross-hatch applicator. Level off high spots. Position shortwave IR curing lamps.', 'Detailing', 90),
  ('Post-detail inspection & customer vehicle handover', 'Final inspection under sunlight & UV lamp. Vacuum interior, clean crystal glass streak-free, dress tire walls with satin dressing. Review warranty care guide with customer.', 'Customer Handling', 15),
  ('End-of-day bay washdown & equipment maintenance', 'Pressure wash all bay floors, empty oil/dirt water separators, load microfiber towels into chemical wash laundry, purge pressure washer hose lines, lock tool carts.', 'Closing', 40),
  ('Studio cash count & register reconciliation', 'Count register cash drawer, balance POS terminal receipts, lock daily safe, report total receipts in studio ledger.', 'Closing', 15),
  ('Update Instagram stories & post client vehicle reel', 'Select 3 before/after inspection clips, edit 15s showcase reel with studio watermark, tag ceramic coating warranty partner, post client handover story.', 'Admin/Social Media', 25)
on conflict do nothing;
