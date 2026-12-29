import {cache} from 'react';
import {cachedRead} from './publicCache';
import {pageContent} from './taniereHistoire.js';
import essai from '@/data/essai-taniere.json';
// Branche d'essai seulement, jamais fusionnée : les contenus proposés s'ajoutent à ceux de la Régie.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function proposer(c:any){
 if(process.env.VERCEL_ENV==='production'||!c)return c;
 const plus=(k:string)=>[...(c[k]||[]),...(essai as any)[k]];// eslint-disable-line @typescript-eslint/no-explicit-any
 const rang=(k:string)=>{const i=essai.order.indexOf(k);return i<0?99:i};
 const recits=[...new Map(plus('recits').map(r=>[r.key,r])).values()].sort((a,b)=>rang(a.key)-rang(b.key)).map(r=>r.key==='monaco'?{...r,body:r.body.replace('pensionnaire de deuxième division.','pensionnaire de deuxième division, 31 à 25. L’aventure s’arrête contre Ajaccio, 33 à 31.')}:r);
 return {...c,dates:plus('dates').sort((a,b)=>a.year-b.year),recits,enigmes:plus('enigmes').filter(e=>!essai.removeEnigmes.includes(e.key)),questions:plus('questions'),presidents:c.presidents?.length?c.presidents:essai.presidents};
}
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
export type WallEntry={name:string;role:string;from:number;to:number;contacts?:string[]};
export type PageContent=ReturnType<typeof pageContent>;
/** Contenus réglés dans la Régie et mur des anciens. `ready` : la base répond ; sinon la page garde l'arbre et ses photos. */
export const getTanierePage=cache(async():Promise<{ready:boolean;open:boolean;wall:WallEntry[];content:PageContent}>=>{
 try{const d=await cachedRead('taniere-page',()=>taniereRpc('page'));return {ready:true,open:d?.open===true,wall:Array.isArray(d?.wall)?d.wall:[],content:pageContent(proposer(d?.content))};}catch{return {ready:false,open:false,wall:[],content:pageContent(null)};}
});
