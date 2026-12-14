create table public.artwork_hearts (
  artwork uuid references public.catalog_entries on delete cascade,
  visitor bytea,
  primary key (artwork, visitor)
);
create table public.artwork_comments (
  id bigint generated always as identity primary key,
  artwork uuid not null references public.catalog_entries on delete cascade,
  visitor bytea not null,
  body text not null check (char_length(body) between 1 and 500 and body ~ '[^[:space:]]'),
  posted_at timestamptz not null default now()
);
create index on public.artwork_comments (artwork, id desc);
create index on public.artwork_comments (visitor, posted_at desc);
alter table public.artwork_hearts enable row level security;
alter table public.artwork_comments enable row level security;
revoke all on public.artwork_hearts, public.artwork_comments from public, anon, authenticated;

create function public.artwork_feedback(p_key text, p_token uuid, p_action text, p_body text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  work_id uuid;
  viewer bytea;
begin
  select id into work_id from public.catalog_entries
    where kind = 'artwork' and key = p_key and published_id is not null for share;
  if work_id is null or p_token is null then return null; end if;
  viewer := sha256(uuid_send(p_token));
  case p_action
    when 'like' then
      insert into public.artwork_hearts values (work_id, viewer) on conflict do nothing;
    when 'unlike' then
      delete from public.artwork_hearts where artwork = work_id and visitor = viewer;
    when 'comment' then
      perform pg_advisory_xact_lock(hashtext(p_token::text));
      if exists (select from public.artwork_comments
        where visitor = viewer and posted_at > now() - interval '10 seconds') then
        return '{"limited":true}'::jsonb;
      end if;
      insert into public.artwork_comments (artwork, visitor, body) values (work_id, viewer, trim(p_body));
    when 'read' then null;
    else raise exception 'Invalid action';
  end case;
  return jsonb_build_object(
    'count', (select count(*) from public.artwork_hearts where artwork = work_id),
    'liked', exists(select from public.artwork_hearts where artwork = work_id and visitor = viewer),
    'comments', coalesce((select jsonb_agg(c.body order by c.id desc) from
      (select id, body from public.artwork_comments where artwork = work_id order by id desc limit 50) c), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.artwork_feedback(text,uuid,text,text) from public, authenticated;
grant execute on function public.artwork_feedback(text,uuid,text,text) to anon;
