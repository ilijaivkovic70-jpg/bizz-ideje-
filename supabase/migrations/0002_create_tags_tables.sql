-- Faza 2.2: tagovi/kategorije za ideje
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  unique (user_id, name)
);

alter table public.tags enable row level security;

create policy "Users can view their own tags"
  on public.tags for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tags"
  on public.tags for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tags"
  on public.tags for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own tags"
  on public.tags for delete
  using (auth.uid() = user_id);

create table if not exists public.idea_tags (
  idea_id uuid not null references public.ideas(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (idea_id, tag_id)
);

alter table public.idea_tags enable row level security;

create policy "Users can view their own idea_tags"
  on public.idea_tags for select
  using (auth.uid() = user_id);

create policy "Users can insert their own idea_tags"
  on public.idea_tags for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own idea_tags"
  on public.idea_tags for delete
  using (auth.uid() = user_id);
