import {cookies} from 'next/headers';
import {cleanCode} from './mediatheque';
export type MediaItem={id:string;title?:string|null;type:string};
export type MediaGame={home:string;away:string;home_logo?:string|null;away_logo?:string|null;home_score?:string|null;away_score?:string|null};
export type MediaEvent={id:string;title:string;description?:string|null;date:string;category:string;match_id?:string|null;game?:MediaGame|null;items:MediaItem[]};
export type MediaAccess={unlocked:boolean;events:MediaEvent[];wait?:boolean};
export const CODE_COOKIE='ah-mediatheque';
/** Code gardé par l'appareil : vérifié par la base à chaque lecture, donc sans effet dès qu'il est changé ou désactivé. */
export const savedCode=async()=>cleanCode((await cookies()).get(CODE_COOKIE)?.value);
// ESSAI : données d'exemple, aucune lecture ni écriture en base. Ne pas fusionner.
import {getSite} from './site';
import {TRIAL_INDEX} from './videoTrial';
const same=(c:string)=>c.toUpperCase()==='ESSAI84';
export async function openMedia(code:string,enter=false):Promise<MediaAccess>{
 void enter;if(!same(code))return {unlocked:false,events:[]};
 const d=await getSite('sport'),ids=Object.keys(TRIAL_INDEX.matches);
 return {unlocked:true,events:d.matches.filter(m=>TRIAL_INDEX.matches[m.id]).sort((a,b)=>String(b.match_date).localeCompare(String(a.match_date))).map(m=>{const n=String(ids.indexOf(m.id)+1),item=(k:number,title:string,type:string):MediaItem=>({id:`${n.repeat(8)}-0000-4000-8000-00000000000${k}`,title,type});
  return {id:m.id,title:m.home_name+' vs '+m.away_name,date:m.match_date||'2026-09-01',category:/FRANCE/i.test(d.teams.find(t=>t.id===m.team_id)?.name||'')?'Avenir 84 - 18 France':'18 Region',match_id:m.id,game:{home:m.home_name,away:m.away_name,home_logo:m.home_logo,away_logo:m.away_logo,home_score:m.home_score==null?null:String(m.home_score),away_score:m.away_score==null?null:String(m.away_score)},
   items:[item(1,'1re mi-temps','YouTube'),item(2,'2e mi-temps','YouTube'),...(TRIAL_INDEX.matches[m.id].photos?[item(3,'Photos','Google Drive')]:[])]};})};
}
export const mediaUrl=async(_item:string,code:string):Promise<unknown>=>same(code)?'https://www.youtube.com/':null;
export const proposeMedia=async(..._a:string[]):Promise<unknown>=>{void _a;return 'ok';};
