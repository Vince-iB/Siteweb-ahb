-- Only locations explicitly selected for public display. No CRM contact or billing data.
create table public.ah_public_partner_locations(
 partner_id uuid primary key references public.ah_partners(id) on delete cascade,
 label text not null, sector text not null, latitude double precision check(latitude between -85 and 85) not null,
 longitude double precision check(longitude between -180 and 180) not null
);
alter table public.ah_public_partner_locations enable row level security;
revoke all on public.ah_public_partner_locations from anon, authenticated, public;
insert into public.ah_public_partner_locations(partner_id,label,sector,latitude,longitude)
 select id,label,sector,lat,lon from (values
 ('98e1c7fe-3a3e-40c1-ad42-fda092eb0b22'::uuid,'Place de l’Horloge, Avignon','Institutions',43.9492888,4.8055893),
 ('f99959d7-b621-4557-94bf-8aad9e0c9c97','Rue Viala, Avignon','Institutions',43.948085,4.805349),
 ('b61034c4-5bde-4d36-8396-241e2af651b1','336 route de Réalpanier, Vedène','Restauration',43.954269,4.897524),
 ('23aca30c-4270-43e5-89e5-fc201a0ac6fe','Allée de la Chartreuse, Montfavet','Restauration',43.901603,4.897738)
 ) seed(id,label,sector,lat,lon) where exists(select from public.ah_partners p where p.id=seed.id);
create function public.ah_public_map_v1(partners_only boolean default false) returns jsonb
language sql stable security definer set search_path='' as $$
 select case when partners_only then (
 select coalesce(jsonb_object_agg(p.partner_id,to_jsonb(p)-'partner_id'),'{}') from public.ah_public_partner_locations p
 join jsonb_array_elements(public.ah_site_partners_v2()::jsonb) v on v->>'id'=p.partner_id::text
 ) else (
 with points as materialized (
 select public.ah_site_match_travel((v->>'id')::uuid) d from jsonb_array_elements(public.ah_site_calendar_v2()::jsonb) v
 where v->>'match_date' is not null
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