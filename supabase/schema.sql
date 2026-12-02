-- Cano's Trucking database. Run once in Supabase > SQL Editor > New query > Run.
create table public.loads (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  due text default '',
  client text default '',
  container text default '',
  pickup text default '',
  from_yard text default '',
  to_yard text default '',
  pay numeric default 0,
  miles numeric default 0,
  fuel numeric default 0,
  tolls numeric default 0,
  other numeric default 0,
  status text not null default 'up' check (status in ('up','done','review')),
  scan boolean default false,
  source text default 'app',
  created_at timestamptz default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  cat text not null default 'Other',
  amt numeric not null default 0,
  note text default '',
  scan boolean default false,
  created_at timestamptz default now()
);

-- Only a logged-in user (the owner) can read or change records
alter table public.loads enable row level security;
alter table public.expenses enable row level security;
create policy "owner full access" on public.loads
  for all to authenticated using (true) with check (true);
create policy "owner full access" on public.expenses
  for all to authenticated using (true) with check (true);
grant select, insert, update, delete on public.loads, public.expenses to authenticated;
grant all on public.loads, public.expenses to service_role;

-- New dispatch loads appear in the app live, without refreshing
alter publication supabase_realtime add table public.loads, public.expenses;
