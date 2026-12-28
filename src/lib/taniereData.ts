import {cache} from 'react';
import {cachedRead} from './publicCache';
export type Memory={body:string;author:string};
export type TaniereEvent={id:string;year:number;title:string;cover:string|null;x:number;y:number};
export type TanierePhoto={id:string;event?:string|null;image:string;year:number;date:string|null;precision:'day'|'year'|'about';title:string;anecdote:string;author:string;memories:Memory[]};
export function supabasePublic(){
 const base=(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||'').replace(/\/+$/,''),key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||'';
 if(!base||!key)throw Error('Service indisponible');
 return {base,headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{})} as Record<string,string>};
}
export async function taniereRpc(name:string,args:Record<string,unknown>={}){
 const {base,headers}=supabasePublic();
 const r=await fetch(`${base}/rest/v1/rpc/ah_taniere_${name}`,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {message?:string}|null)?.message||`Supabase HTTP ${r.status}`);
 return r.json();
}
// Base non préparée ou indisponible : la frise garde les repères du club, sans formulaire.
export const getTaniere=cache(async():Promise<{open:boolean;photos:TanierePhoto[];events:TaniereEvent[]}>=>{
 try{const d=await cachedRead('taniere',()=>taniereRpc('public'));return {open:d?.open===true,photos:Array.isArray(d?.photos)?d.photos.filter((p:TanierePhoto)=>p.image):[],events:Array.isArray(d?.events)?d.events:[]};}catch{return {open:false,photos:[],events:[]};}
});
export type WallEntry={name:string;role:string;from:number;to:number};
/** Mur des anciens. `trial` : version d'essai sans la base, où rien n'est enregistré. */
export const getWall=cache(async():Promise<{open:boolean;trial:boolean;wall:WallEntry[]}>=>{
 try{const d=await cachedRead('taniere-wall',()=>taniereRpc('wall'));return {open:d?.open===true,trial:false,wall:Array.isArray(d?.wall)?d.wall:[]};}catch{return {open:false,trial:process.env.VERCEL_ENV!=='production',wall:[]};}
});
