import {cookies,headers as requestHeaders} from 'next/headers';
import {supabasePublic} from './taniereData';
import {cleanCode} from './mediatheque';
export type MediaItem={id:string;title?:string|null;type:string};
export type MediaGame={home:string;away:string;home_logo?:string|null;away_logo?:string|null;home_score?:string|null;away_score?:string|null};
export type MediaEvent={id:string;title:string;description?:string|null;date:string;category:string;match_id?:string|null;game?:MediaGame|null;items:MediaItem[]};
export type MediaAccess={unlocked:boolean;events:MediaEvent[];wait?:boolean};
export const CODE_COOKIE='ah-mediatheque';
/** Code gardé par l'appareil : vérifié par la base à chaque lecture, donc sans effet dès qu'il est changé ou désactivé. */
export const savedCode=async()=>cleanCode((await cookies()).get(CODE_COOKIE)?.value);
/** Lieu approximatif donné par l'hébergeur, pour les statistiques de la Régie ; jamais l'adresse IP. */
async function origin(){
 const h=await requestHeaders();let city=h.get('x-vercel-ip-city')||'';try{city=decodeURIComponent(city);}catch{}
 return {country:h.get('x-vercel-ip-country'),region:h.get('x-vercel-ip-country-region'),city:city||null,agent:h.get('user-agent')};
}
async function call(name:string,args:Record<string,unknown>){
 const {base,headers}=supabasePublic();
 const r=await fetch(`${base}/rest/v1/rpc/${name}`,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('Médiathèque indisponible');
 return r.json();
}
export async function openMedia(code:string,enter=false):Promise<MediaAccess>{
 if(!code)return {unlocked:false,events:[]};
 const v=await call('ah_site_videos_open',{p_code:code,p_enter:enter,p_from:enter?await origin():{}});
 return {unlocked:v?.unlocked===true,events:Array.isArray(v?.events)?v.events:[],wait:v?.wait===true};
}
export const mediaUrl=async(item:string,code:string):Promise<unknown>=>code?call('ah_site_video_url',{p_item:item,p_code:code,p_from:await origin()}):null;
export const proposeMedia=(match:string,url:string,title:string):Promise<unknown>=>call('ah_site_video_propose',{p_match:match,p_url:url,p_title:title});
