import {NextRequest,NextResponse} from 'next/server';
import {CODE_COOKIE,openVideos,savedCode} from '@/lib/videoAccess';
import {cleanCode,isUuid} from '@/lib/matchVideos';
export const dynamic='force-dynamic';
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
const cookie={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
function target(q:URLSearchParams){const match=q.get('match'),team=q.get('team');return (match&&!isUuid(match))||(team&&!isUuid(team))?null:{match,team};}
export async function GET(req:NextRequest){
 const t=target(req.nextUrl.searchParams);if(!t)return json({error:'Adresse invalide.'},400);
 try{const code=await savedCode(),r=await openVideos({...t,code}),res=json(r);if(code&&!r.unlocked&&!r.wait)res.cookies.set(CODE_COOKIE,'',{...cookie,maxAge:0});return res;}
 catch{return json({error:'Les vidéos sont momentanément indisponibles.'},503);}
}
export async function POST(req:NextRequest){
 const t=target(req.nextUrl.searchParams);if(!t)return json({error:'Adresse invalide.'},400);
 const code=cleanCode((await req.json().catch(()=>null))?.code);if(!code)return json({error:'Entrez le code de votre équipe.'},400);
 try{
  const r=await openVideos({...t,code,enter:true});
  if(r.wait)return json({error:'Trop d’essais. Réessayez dans dix minutes.'},429);
  if(!r.unlocked)return json({error:'Ce code n’est pas reconnu. Vérifiez-le auprès de votre coach.'},401);
  const res=json(r);res.cookies.set(CODE_COOKIE,code,{...cookie,maxAge:60*60*24*180});return res;
 }catch{return json({error:'Les vidéos sont momentanément indisponibles.'},503);}
}
export async function DELETE(){const res=json({ok:true});res.cookies.set(CODE_COOKIE,'',{...cookie,maxAge:0});return res;}
