-- The event trigger runs automatically and does not need to be exposed as an RPC.
do $migration$
begin
  if exists (
    select 1 from pg_proc
    where oid = to_regprocedure('public.rls_auto_enable()')
      and prorettype = 'event_trigger'::regtype
  ) then
    revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end;
$migration$;
