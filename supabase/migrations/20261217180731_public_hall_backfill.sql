create or replace function public.ah_public_map_v1(partners_only boolean default false) returns jsonb
language sql stable security definer set search_path='' as $$
 select case when partners_only then (
 select coalesce(jsonb_object_agg(p.partner_id,to_jsonb(p)-'partner_id'),'{}') from public.ah_public_partner_locations p
 join jsonb_array_elements(public.ah_site_partners_v2()::jsonb) v on v->>'id'=p.partner_id::text
 ) else (
 with games as materialized (
 select public.ah_site_match_travel(m.id) d,m.raw_data->>'equipementId' eq, m.publication_exceptional_venue_enabled is true exceptional
 from jsonb_array_elements(public.ah_site_calendar_v2()::jsonb) v
 join public.ah_matches m on m.id=(v->>'id')::uuid
 where v->>'match_date' is not null
 ), halls(eq,name,address,city,latitude,longitude) as (values
 -- FFHandball match sheets 2640355, 2640365, 2640372, 2640386. Map references only.
 ('439','Gymnase des Eucalyptus','20 avenue des Eucalyptus','06200 Nice',43.67620,7.22099),
 ('764','Henri Ferrari','Avenue du Maréchal Juin','34110 Frontignan',43.438399,3.741247),
 ('2515','Jean-Christophe Lafaille','14 avenue Commandant Dumont','05000 Gap',44.56560,6.08637),
 ('7101','Laurent Puigségur','Rue Henri Moynier','34830 Jacou',43.66788,3.91160),
 ('2295','André Gimard','200 rue Auguste Renoir','84000 Avignon',43.94694,4.85333)
 ), known as (
 select eq,(jsonb_agg(d->'destination' order by (d#>>'{destination,name}') nulls last))->0 dest
 from games where not exceptional and eq ~ '^[1-9][0-9]*$' and d#>>'{destination,latitude}' is not null and d#>>'{destination,longitude}' is not null
 group by eq having count(distinct (d#>>'{destination,latitude}',d#>>'{destination,longitude}'))=1
 ), points as materialized (
 select case when g.exceptional or g.d#>>'{destination,latitude}' is not null or g.d#>>'{destination,longitude}' is not null
 or nullif(g.d#>>'{destination,name}','') is not null then g.d
 else jsonb_set(g.d,'{destination}',coalesce(k.dest,to_jsonb(h)-'eq','{}'::jsonb)) end d
 from games g left join known k using(eq) left join halls h using(eq)
 )
 select coalesce(jsonb_object_agg(d->>'id',jsonb_build_object('origin',d->'origin','destination',d->'destination',
 'km',d#>'{route,distance_km}','line',(
 select jsonb_agg(g->i order by i) from (select d#>'{route,geometry}' g) geom
 cross join lateral generate_series(0,jsonb_array_length(g)-1,greatest(1,jsonb_array_length(g)/90)) i
 ))),'{}') from points where d#>>'{destination,latitude}' is not null
 ) end
$$;
revoke all on function public.ah_public_map_v1(boolean) from public;
grant execute on function public.ah_public_map_v1(boolean) to anon,authenticated;

-- Enrich only empty federal fixture records. Retain every existing or exceptional venue.
-- Federal equipment ids are the stable join key. Coordinates verified with IGN, the municipal
-- Frontignan map, Data ES, and the existing confirmed André Gimard fixture point.
with halls(eq,name,address,city,latitude,longitude) as (values
 ('439','Gymnase des Eucalyptus','20 avenue des Eucalyptus','06200 Nice',43.67620,7.22099),
 ('764','Henri Ferrari','Avenue du Maréchal Juin','34110 Frontignan',43.438399,3.741247),
 ('2515','Jean-Christophe Lafaille','14 avenue Commandant Dumont','05000 Gap',44.56560,6.08637),
 ('7101','Laurent Puigségur','Rue Henri Moynier','34830 Jacou',43.66788,3.91160),
 ('2295','André Gimard','200 rue Auguste Renoir','84000 Avignon',43.94694,4.85333)
)
update public.ah_matches m set venue=h.name,address=h.address,city=h.city,latitude=h.latitude,longitude=h.longitude
from halls h where m.raw_data->>'equipementId'=h.eq
and m.publication_exceptional_venue_enabled is distinct from true
and m.latitude is null and m.longitude is null and nullif(btrim(m.venue),'') is null
and nullif(btrim(m.address),'') is null and nullif(btrim(m.city),'') is null;
