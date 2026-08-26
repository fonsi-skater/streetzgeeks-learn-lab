-- Streetzgeeks Learn Lab — Supabase schema
-- Paste this into: Supabase Dashboard → SQL Editor → New query → Run

-- One row per completed unit per user
create table if not exists progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  unit_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, unit_id)
);

-- Row Level Security: users can only ever see/modify their own rows
alter table progress enable row level security;

drop policy if exists "Users can read own progress" on progress;
create policy "Users can read own progress"
  on progress for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on progress;
create policy "Users can insert own progress"
  on progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own progress" on progress;
create policy "Users can delete own progress"
  on progress for delete
  using (auth.uid() = user_id);
