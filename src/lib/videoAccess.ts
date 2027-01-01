import {cookies} from 'next/headers';
import {cleanCode} from './matchVideos';
export type VideoItem={id:string;title?:string|null;type:string;kind:'video'|'photo'};
export type VideoEvent={id:string;title:string;description?:string|null;date:string;category:string;team_id?:string|null;match_id?:string|null;items:VideoItem[]};
export type VideoAccess={unlocked:boolean;locked:number;events:VideoEvent[];wait?:boolean};
export const CODE_COOKIE='ah-videos';
/** Code gardé par l'appareil : vérifié par la base à chaque lecture, donc sans effet dès qu'il est changé ou désactivé. */
export const savedCode=async()=>cleanCode((await cookies()).get(CODE_COOKIE)?.value);
// ESSAI : données d'exemple, aucune lecture ni écriture en base. Ne pas fusionner.
import {getSite} from './site';
import {TRIAL_INDEX} from './videoTrial';
const same=(c:string)=>c.toUpperCase()==='ESSAI84';
export async function openVideos({code='',match=null}:{code?:string;match?:string|null;team?:string|null;enter?:boolean}):Promise<VideoAccess>{
 const games=(await getSite('sport')).matches.filter(m=>TRIAL_INDEX.matches[m.id]&&(!match||m.id===match)).sort((a,b)=>String(b.match_date).localeCompare(String(a.match_date)));
 const ids=Object.keys(TRIAL_INDEX.matches);
 const events:VideoEvent[]=games.map(m=>{const n=String(ids.indexOf(m.id)+1),item=(k:number,title:string,kind:'video'|'photo'):VideoItem=>({id:`${n.repeat(8)}-0000-4000-8000-00000000000${k}`,title,type:kind==='photo'?'Google Drive':'YouTube',kind});
  return {id:m.id,title:m.home_name+' – '+m.away_name,date:m.match_date||'',category:'',team_id:m.team_id,match_id:m.id,items:[item(1,'1re mi-temps','video'),item(2,'2e mi-temps','video'),...(TRIAL_INDEX.matches[m.id].photos?[item(3,'Photos','photo')]:[])]};});
 return same(code)?{unlocked:true,locked:0,events}:{unlocked:false,locked:events.length,events:[]};
}
export const videoUrl=async(_item:string,code:string):Promise<unknown>=>same(code)?'https://www.youtube.com/':null;
