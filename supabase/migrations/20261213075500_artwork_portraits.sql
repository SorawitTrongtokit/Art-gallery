-- Keep the existing storage checks (including legacy Drive imports on hosted instances).
do $migration$
declare
  definition text := pg_get_functiondef('public.catalog_save(jsonb,uuid)'::regprocedure);
  original text := $old$elsif entry.kind = 'artwork' and item->'data'->>'imageId' is not null then
      media_ids := array[(item->'data'->>'imageId')::uuid];$old$;
  replacement text := $new$elsif entry.kind = 'artwork' then
      media_ids := array_remove(array[
        (item->'data'->>'imageId')::uuid,
        (item->'data'->>'portraitId')::uuid
      ], null);$new$;
begin
  if strpos(definition, original) = 0 then
    if strpos(definition, replacement) > 0 then return; end if;
    raise exception 'Unexpected catalog_save definition';
  end if;
  execute replace(definition, original, replacement);
end;
$migration$;
