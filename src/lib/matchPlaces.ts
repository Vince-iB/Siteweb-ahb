import {cache} from 'react';
import {cachedRead} from './publicCache';
type Place={destination?:{city?:string;latitude?:number;longitude?:number}};
// Lieux des rencontres, sans les tracés d'itinéraires. null en cas d'échec, jamais une liste vide trompeuse.
export const getMatchPlaces=cache(async():Promise<Record<string,Place>|null>=>{
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!base||!key)return null;
 try{return await cachedRead('match-places',async()=>{
  const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_public_map_v1',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({partners_only:false}),cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(!r.ok)throw Error(`Supabase HTTP ${r.status}`);
  const rows=await r.json() as Record<string,Place>;
  return Object.fromEntries(Object.entries(rows).map(([id,p])=>[id,{destination:{city:p.destination?.city,latitude:p.destination?.latitude,longitude:p.destination?.longitude}}]));
 });}catch{return null;}
});
