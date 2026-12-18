import React from 'react'
import {fixtures} from '../../lib/horde.js'
import {point} from '../../lib/travelModel.js'
import {safeImage,safeLink,today} from '../../lib/site'
import {teamOrigin} from '../../lib/navigationContext.js'
import {Horde} from './Horde'
async function geography(partners){
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL
 const key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
 if(!base||!key)return {}
 try{
  const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_public_map_v1',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({partners_only:partners}),cache:'no-store',signal:AbortSignal.timeout(6000)})
  return r.ok?await r.json():{}
 }catch{return {}}
}
export default async function ClubMap({data,mode,teamId='',day=today()}){
 const partners=mode==='partners',geo=await geography(partners)
 const rows=partners?data.partners.map(p=>({id:p.id,name:p.name,phone:p.phone,site:safeLink(p.website||''),crest:safeImage(p.logo_url||''),xy:point(geo[p.id]),address:geo[p.id]?.label,category:geo[p.id]?.sector||'Autres'})):
 fixtures(data.matches.filter(m=>!teamId||m.team_id===teamId),data.teams,geo,day)
 return <Horde rows={rows} day={day} mode={mode} origin={teamId?teamOrigin(teamId,'deplacements'):mode==='home'?'/la-horde':undefined} logo={safeImage(data.settings.logo||'')} complete={!!data.calendarComplete}/>
}
