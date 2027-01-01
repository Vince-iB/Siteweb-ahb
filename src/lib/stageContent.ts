import {cache} from 'react';
import {cachedRead} from './publicCache';
export type StageCoach={name:string;photo?:string|null};
export type Stage={id:string;slug:string;title:string;season?:string;stage_type?:string;external_registration_url?:string;show_in_carousel?:boolean;show_in_agenda?:boolean;waitlist_enabled?:boolean;intro?:string;description?:string;programme?:string;audience?:string;equipment?:string;conditions?:string;report?:string;starts_on:string;ends_on:string;hours?:string;facility?:string;facility_id?:string;cover_url?:string;gallery:string[];capacity?:number|null;registration_open:boolean;registration_token?:string;payment_mode?:string;tariffs:{name:string;price?:number|null}[];coaches:StageCoach[]};
export type Engagement={id:string;slug:string;title:string;season?:string;category?:string;establishment?:string;location?:string;action_date?:string;description?:string;objectives?:string;report?:string;children_count?:number|null;sessions_count?:number|null;hours_count?:number|null;cover_url?:string;gallery:string[];coaches:StageCoach[]};
export const getStageContent=cache(async():Promise<{available:boolean;stages:Stage[];engagements:Engagement[]}>=>{
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(base&&key)try{const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_site_stage_engagement_snapshot',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:AbortSignal.timeout(10000)});if(r.ok){const d=await r.json();if(Array.isArray(d.stages)&&Array.isArray(d.engagements)){
 let extra:Record<string,{stage_type?:string;external_registration_url?:string;show_in_carousel?:boolean;show_in_agenda?:boolean;waitlist_enabled?:boolean}>={};
 try{const x=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_stage_public_details',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:'{}',cache:'no-store',signal:AbortSignal.timeout(3000)});if(x.ok){const raw=await x.json();if(Array.isArray(raw))extra=Object.fromEntries(raw.map(v=>[v.id,v]));}}catch{/* base historique toujours disponible */}
 const stages=d.stages.map((s:Stage)=>{const x=extra[s.id],url=typeof x?.external_registration_url==='string'&&/^https:\/\/(www\.)?billetweb\.fr\/[a-zA-Z0-9][a-zA-Z0-9_/?=&.%+~-]*$/.test(x.external_registration_url)?x.external_registration_url:undefined;return {...s,stage_type:x?.stage_type,show_in_carousel:x?.show_in_carousel,show_in_agenda:x?.show_in_agenda,waitlist_enabled:x?.waitlist_enabled,external_registration_url:url,registration_open:s.registration_open||!!url};});
 return {...d,stages,available:true};
}}}catch{/* do not fabricate data */}
 return {available:false,stages:[],engagements:[]};
});
// L'accueil n'affiche que l'annonce des stages : lecture gardée 5 min. Les pages de stage et d'inscription restent en direct.
export const getHomeStages=cache(async()=>{
 try{return await cachedRead('home-stages',async()=>{const d=await getStageContent();if(!d.available)throw Error('Stages indisponibles');return d.stages;});}catch{return [];}
});
