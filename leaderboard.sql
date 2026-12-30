-- ASE WARS: the shared high-score board.
-- Paste this into the SQL editor of a Supabase project and run it. It is safe
-- to run again: nothing is dropped and no score is lost.
--
-- The scores live in a schema the web API does not serve. The public key can
-- call the two functions at the bottom, and nothing else: read the top 25,
-- and hand in a score that is checked here before it counts.

create schema if not exists board;
revoke all on schema board from public, anon, authenticated;

create table if not exists board.scores (
  mode   text        not null check (mode ~ '^(campaign|overtime|inbox|daily-[0-9]{1,5})$'),
  -- A fingerprint of the player's own secret, never the secret itself.
  player text        not null check (player ~ '^[0-9a-f]{64}$'),
  name   text        not null check (char_length(name) between 2 and 14 and name !~ '[<>&"''`[:cntrl:]]'),
  score  integer     not null check (score between 1 and 5000000),
  detail text        not null default '' check (char_length(detail) <= 28 and detail !~ '[<>&"''`[:cntrl:]]'),
  at     timestamptz not null default now(),
  primary key (mode, player)
);
create index if not exists scores_best on board.scores (mode, score desc, at);
create index if not exists scores_recent on board.scores (at);
alter table board.scores enable row level security;
revoke all on table board.scores from public, anon, authenticated;

create or replace function board.top(which text, secret text)
returns table (place bigint, name text, score integer, detail text, mine boolean)
language sql stable security definer set search_path = '' as $$
  select row_number() over (order by s.score desc, s.at), s.name, s.score, s.detail,
         s.player = encode(sha256(convert_to(coalesce(secret, ''), 'UTF8')), 'hex')
  from board.scores s where s.mode = which
  order by s.score desc, s.at limit 25
$$;

-- True when this is the player's new best.
create or replace function board.post(which text, secret text, nick text, points integer, note text)
returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  me text;
  best integer;
begin
  if secret is null or secret !~ '^[a-z0-9]{24}$' then
    raise exception 'That is not a player';
  end if;
  me := encode(sha256(convert_to(secret, 'UTF8')), 'hex');
  select s.score into best from board.scores s where s.mode = which and s.player = me;
  -- A whole department can play at once. A script cannot fill the table.
  -- PT429 is "too many requests": the game keeps the score and tries later.
  if best is null and (select count(*) from board.scores s where s.at > now() - interval '1 hour') >= 300 then
    raise sqlstate 'PT429' using message = 'The board is busy, try again later';
  end if;
  insert into board.scores as s (mode, player, name, score, detail)
  values (which, me, nick, points, coalesce(note, ''))
  on conflict (mode, player) do update set
    name   = excluded.name,
    score  = greatest(s.score, excluded.score),
    detail = case when excluded.score > s.score then excluded.detail else s.detail end,
    at     = case when excluded.score > s.score then now() else s.at end
  where excluded.score > s.score or excluded.name <> s.name;
  return best is null or points > best;
end
$$;

revoke all on function board.top(text, text), board.post(text, text, text, integer, text) from public, anon, authenticated;
grant usage on schema board to anon;
grant execute on function board.top(text, text), board.post(text, text, text, integer, text) to anon;

-- The two doors.
create or replace function public.top_scores(which text, secret text default '')
returns table (place bigint, name text, score integer, detail text, mine boolean)
language sql stable security invoker set search_path = '' as $$
  select * from board.top(which, secret)
$$;
create or replace function public.post_score(which text, secret text, nick text, points integer, note text default '')
returns boolean
language sql security invoker set search_path = '' as $$
  select board.post(which, secret, nick, points, note)
$$;
revoke all on function public.top_scores(text, text), public.post_score(text, text, text, integer, text) from public, anon, authenticated;
grant execute on function public.top_scores(text, text), public.post_score(text, text, text, integer, text) to anon;

notify pgrst, 'reload schema';
