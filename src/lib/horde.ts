import {cache} from 'react';
import {cachedRead} from './publicCache';
export type HordeSection={id:string;title:string;subtitle:string;body:string;image_url:string;gallery:string[];link_label:string;link_url:string;enabled:boolean;sort_order:number;show_home:boolean;show_menu:boolean};
export const hordeUrl=(v?:string)=>v&&(/^\/(?![\/\\])[^\\\s]*$/.test(v)||/^https:\/\/[^\s]+$/i.test(v))?v:'';
export const getHorde=cache(async():Promise<{hero:HordeSection|null;sections:HordeSection[]}>=>{
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(base&&key)try{
 const rows=await cachedRead('horde',async()=>{const res=await fetch(base.replace(/\/$/,'')+'/rest/v1/ah_site_horde_sections?enabled=eq.true&select=*&order=sort_order.asc,id.asc',{headers:{apikey:key},cache:'no-store',signal:AbortSignal.timeout(3500)});
 if(!res.ok)throw Error(`Supabase HTTP ${res.status}`);return await res.json() as HordeSection[];});
 if(Array.isArray(rows))return {hero:rows.find(r=>r.id==='hero')||null,sections:rows.filter(r=>r.id!=='hero'&&r.enabled)};
 }catch{/* no fabricated content */}
 return {hero:null,sections:[]};
});
