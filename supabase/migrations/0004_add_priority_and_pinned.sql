-- Prioritet i pribodene (pinned) ideje
alter table public.ideas
  add column if not exists priority text not null default 'srednji'
    check (priority in ('nizak', 'srednji', 'visok')),
  add column if not exists pinned boolean not null default false;
