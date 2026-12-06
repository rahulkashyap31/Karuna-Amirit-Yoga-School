-- ============================================================
-- KARUNA AMRIT YOGA SCHOOL - SUPABASE POSTGRESQL SCHEMA
-- Run this SQL in your Supabase SQL Editor to enable live
-- multi-device database persistence for Admin Panel & QR Attendance.
-- ============================================================

-- 1. Key-Value CMS Store for Site Settings, Home/About/Contact Pages, Navigation & Theme
create table if not exists public.cms_config (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- 2. Courses & Retreats (all 17 programs editable from WP Admin)
create table if not exists public.courses (
  id text primary key,
  slug text unique not null,
  category text not null,
  title text not null,
  subtitle text,
  duration text,
  level text,
  certification text,
  location text,
  hero_image text,
  summary text,
  overview text,
  highlights jsonb default '[]'::jsonb,
  curriculum jsonb default '[]'::jsonb,
  schedule jsonb default '[]'::jsonb,
  batches jsonb default '[]'::jsonb,
  pricing jsonb default '[]'::jsonb,
  included jsonb default '[]'::jsonb,
  not_included jsonb default '[]'::jsonb,
  faqs jsonb default '[]'::jsonb,
  featured boolean default false,
  status text default 'published',
  sort_order int default 0,
  updated_at timestamptz default now()
);

-- 3. Blog Posts
create table if not exists public.blogs (
  id text primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  author text not null,
  read_time text,
  published_at text,
  featured_image text,
  excerpt text,
  content text not null,
  tags jsonb default '[]'::jsonb,
  status text default 'published',
  updated_at timestamptz default now()
);

-- 4. Teachers / Faculty
create table if not exists public.teachers (
  id text primary key,
  name text not null,
  role text not null,
  specialty text,
  experience text,
  bio text,
  image text,
  sort_order int default 0
);

-- 5. Testimonials
create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  country text,
  program text,
  rating int default 5,
  quote text not null,
  avatar text
);

-- 6. Students Directory (for QR Attendance)
create table if not exists public.students (
  id text primary key,
  roll_number text unique not null,
  name text not null,
  email text,
  phone text,
  course_id text,
  batch_label text,
  qr_token text unique not null,
  status text default 'active',
  created_at timestamptz default now()
);

-- 7. Attendance QR Sessions
create table if not exists public.attendance_sessions (
  id text primary key,
  course_id text not null,
  course_title text not null,
  session_name text not null,
  session_date text not null,
  instructor text,
  token text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 8. Attendance Records (Mobile QR Scan Check-ins)
create table if not exists public.attendance_records (
  id text primary key,
  session_id text not null references public.attendance_sessions(id) on delete cascade,
  student_id text not null,
  student_name text not null,
  roll_number text,
  course_id text,
  session_date text not null,
  status text default 'present',
  method text default 'qr_mobile',
  checked_in_at timestamptz default now(),
  device_info text
);

-- 9. WhatsApp / Form Inquiries Log
create table if not exists public.inquiries (
  id text primary key,
  name text not null,
  email text,
  phone text,
  course_title text,
  accommodation text,
  batch_date text,
  message text,
  status text default 'new',
  created_at timestamptz default now()
);

-- Enable Row Level Security & Public/Anon policies (for static site + admin login)
alter table public.cms_config enable row level security;
alter table public.courses enable row level security;
alter table public.blogs enable row level security;
alter table public.teachers enable row level security;
alter table public.testimonials enable row level security;
alter table public.students enable row level security;
alter table public.attendance_sessions enable row level security;
alter table public.attendance_records enable row level security;
alter table public.inquiries enable row level security;

-- NOTE: For production hardening, replace "using (true)" with authenticated Supabase Auth policies.
-- These starter policies allow immediate plug-and-play with Anon Key on Netlify / GitHub Pages.
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'cms_config','courses','blogs','teachers','testimonials',
    'students','attendance_sessions','attendance_records','inquiries'
  ] loop
    execute format('drop policy if exists "Allow all access" on public.%I;', tbl);
    execute format('create policy "Allow all access" on public.%I for all using (true) with check (true);', tbl);
  end loop;
end $$;
