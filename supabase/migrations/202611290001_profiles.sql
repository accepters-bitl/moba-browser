create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 24),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profiles are publicly readable" on public.profiles for select using (true);
create policy "players manage their profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
