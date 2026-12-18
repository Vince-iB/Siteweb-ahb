-- Fiches équipes : ordre sportif et avatar public du même référentiel.
-- Conserve les droits et les conditions de publication existants.
CREATE OR REPLACE FUNCTION public.ah_site_team_coaches_v2()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
 select coalesce(jsonb_agg(jsonb_build_object(
   'team_id',r.team_id,'name',s.name,'role',r.role,
   'avatar_id',s.avatar_id,
   'photo_url',case when p.photo then s.photo_url end,
   'email',case when p.contact then s.email end,
   'phone',case when p.contact then s.phone end)
   order by r.team_id,
     case r.role when 'Coach principal' then 0 when 'Coach adjoint' then 1 else 2 end,
     r.created_at asc nulls last,s.created_at asc nulls last,r.id),'[]'::jsonb)
 from public.ah_team_staff r
 join public.ah_staff_members s on s.id=r.staff_id and s.active
 join public.ah_teams t on t.id=r.team_id and t.active
 join public.ah_site_team_profiles tp on tp.team_id=t.id and tp.status='published'
 cross join lateral (select count(*) n,bool_or(photo_visible) photo,bool_or(contact_visible) contact
 from public.ah_site_people where staff_id=s.id and status='published') p where p.n>0;
$function$;

-- Ne supprime et recrée plus les affectations conservées : date et identifiant
-- d'enregistrement restent stables. SECURITY INVOKER et RLS inchangés.
CREATE OR REPLACE FUNCTION public.ah_staff_replace_teams(p_staff uuid, p_rows jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO 'pg_catalog', 'public'
AS $function$
BEGIN
 IF p_staff IS NULL OR jsonb_typeof(p_rows) IS DISTINCT FROM 'array' OR jsonb_array_length(p_rows)>100 THEN
   RAISE EXCEPTION 'Affectations invalides';
 END IF;
 DELETE FROM public.ah_team_staff a
 WHERE a.staff_id=p_staff AND NOT EXISTS (
   SELECT 1 FROM jsonb_to_recordset(p_rows) AS x(team_id uuid,role text)
   WHERE x.team_id=a.team_id AND x.role=a.role
 );
 INSERT INTO public.ah_team_staff(team_id,staff_id,role,sort_order,can_receive_request,is_primary_contact)
 SELECT x.team_id,p_staff,x.role,coalesce(x.sort_order,0),coalesce(x.can_receive_request,true),coalesce(x.is_primary_contact,false)
 FROM jsonb_to_recordset(p_rows) AS x(team_id uuid,role text,sort_order int,can_receive_request boolean,is_primary_contact boolean)
 ON CONFLICT (team_id,staff_id,role) DO UPDATE SET
   sort_order=excluded.sort_order,
   can_receive_request=excluded.can_receive_request,
   is_primary_contact=excluded.is_primary_contact;
END $function$;
