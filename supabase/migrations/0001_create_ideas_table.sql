-- Faza 0.3: tabela ideas + RLS
create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'nova'
    check (status in ('nova', 'u_razradi', 'u_radu', 'odustao', 'gotovo')),
  pros text,
  cons text,
  feasibility_notes text,
  steps_taken text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.ideas enable row level security;

create policy "Users can view their own ideas"
  on public.ideas for select
  using (auth.uid() = user_id);

create policy "Users can insert their own ideas"
  on public.ideas for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own ideas"
  on public.ideas for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own ideas"
  on public.ideas for delete
  using (auth.uid() = user_id);

-- auto-updates updated_at on every row change
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger ideas_set_updated_at
  before update on public.ideas
  for each row
  execute function public.set_updated_at();
