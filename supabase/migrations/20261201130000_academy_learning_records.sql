alter table public.academy_course_progress
  add column if not exists completed_at timestamptz;
