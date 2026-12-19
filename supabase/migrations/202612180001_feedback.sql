create table if not exists public.feedback_rate_limits (
  fingerprint text primary key,
  window_started_at timestamptz not null default now(),
  submissions integer not null default 0
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  rating smallint not null check (rating between 1 and 5),
  reviewer_name text not null check (char_length(trim(reviewer_name)) between 2 and 80),
  organisation text check (organisation is null or char_length(organisation) <= 100),
  reviewer_role text check (reviewer_role is null or char_length(reviewer_role) <= 100),
  project text not null check (project in ('order-processing-system', 'gwenbooks', 'koditrack', 'pesachain', 'other')),
  comments text not null check (char_length(trim(comments)) between 12 and 1500),
  display_permission boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.feedback enable row level security;
alter table public.feedback_rate_limits enable row level security;
revoke all on public.feedback from anon, authenticated;
revoke all on public.feedback_rate_limits from anon, authenticated;

create or replace function public.consume_feedback_rate_limit(p_fingerprint text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  current_count integer;
begin
  insert into public.feedback_rate_limits (fingerprint, window_started_at, submissions)
  values (p_fingerprint, now(), 1)
  on conflict (fingerprint) do update
    set window_started_at = case
          when public.feedback_rate_limits.window_started_at < now() - interval '24 hours' then now()
          else public.feedback_rate_limits.window_started_at
        end,
        submissions = case
          when public.feedback_rate_limits.window_started_at < now() - interval '24 hours' then 1
          else public.feedback_rate_limits.submissions + 1
        end
  returning submissions into current_count;
  return current_count <= 3;
end;
$$;

revoke all on function public.consume_feedback_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_feedback_rate_limit(text) to service_role;

create or replace view public.public_feedback as
select id,
       rating,
       case when display_permission then reviewer_name else 'Anonymous' end as reviewer_name,
       case when display_permission then organisation else null end as organisation,
       case when display_permission then reviewer_role else null end as reviewer_role,
       project,
       comments,
       created_at
from public.feedback
where status = 'approved';

revoke all on public.public_feedback from public;
grant select on public.public_feedback to anon, authenticated;
