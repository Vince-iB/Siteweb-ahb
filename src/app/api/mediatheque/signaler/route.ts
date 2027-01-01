import {NextRequest,NextResponse} from 'next/server';
import {proposeMedia} from '@/lib/mediathequeAccess';
import {cleanCode,cleanLink,isUuid} from '@/lib/mediatheque';
export const dynamic='force-dynamic';
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
/** Lien signalé par un visiteur : il attend dans la Régie, rien ne s'affiche sur le site. */
export async function POST(req:NextRequest){
 const origin=req.headers.get('origin');if(origin&&new URL(origin).host!==req.headers.get('host'))return json({error:'Envoi refusé.'},403);
 const body=await req.json().catch(()=>null),url=cleanLink(body?.url);
 if(body?.site)return json({ok:true}); // champ piège, invisible pour une personne
 if(!isUuid(body?.match))return json({error:'Match introuvable.'},400);
 if(!url)return json({error:'Ce lien n’est pas complet. Copiez l’adresse entière de la vidéo.'},400);
 try{const r=await proposeMedia(body.match,url,cleanCode(body?.title));
  return r==='ok'?json({ok:true}):r==='wait'?json({error:'Beaucoup d’envois en ce moment. Réessayez plus tard.'},429):json({error:'Ce lien n’a pas pu être envoyé.'},400);}
 catch{return json({error:'L’envoi n’a pas fonctionné. Réessayez.'},503);}
}
