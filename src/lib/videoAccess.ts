import {cookies} from 'next/headers';
import {supabasePublic} from './taniereData';
import {cleanCode} from './matchVideos';
export type VideoItem={id:string;title?:string|null;type:string;kind:'video'|'photo'};
export type VideoEvent={id:string;title:string;description?:string|null;date:string;category:string;team_id?:string|null;match_id?:string|null;items:VideoItem[]};
export type VideoAccess={unlocked:boolean;locked:number;events:VideoEvent[];wait?:boolean};
export const CODE_COOKIE='ah-videos';
/** Code gardé par l'appareil : vérifié par la base à chaque lecture, donc sans effet dès qu'il est changé ou désactivé. */
export const savedCode=async()=>cleanCode((await cookies()).get(CODE_COOKIE)?.value);
async function call(name:string,args:Record<string,unknown>){
 const {base,headers}=supabasePublic();
 const r=await fetch(`${base}/rest/v1/rpc/${name}`,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('Vidéos indisponibles');
 return r.json();
}
export async function openVideos({code='',match=null,team=null,enter=false}:{code?:string;match?:string|null;team?:string|null;enter?:boolean}):Promise<VideoAccess>{
 const v=await call('ah_site_videos_open',{p_code:code||null,p_match:match,p_team:team,p_enter:enter});
 return {unlocked:v?.unlocked===true,locked:Number(v?.locked)||0,events:Array.isArray(v?.events)?v.events:[],wait:v?.wait===true};
}
export const videoUrl=(item:string,code:string):Promise<unknown>=>call('ah_site_video_url',{p_item:item,p_code:code||null});
