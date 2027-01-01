import {NextRequest,NextResponse} from 'next/server';
import {CODE_COOKIE,openMedia,savedCode} from '@/lib/mediathequeAccess';
import {cleanCode} from '@/lib/mediatheque';
export const dynamic='force-dynamic';
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
const cookie={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
export async function GET(){
 try{const code=await savedCode(),r=await openMedia(code),res=json(r);if(code&&!r.unlocked&&!r.wait)res.cookies.set(CODE_COOKIE,'',{...cookie,maxAge:0});return res;}
 catch{return json({error:'La médiathèque est momentanément indisponible.'},503);}
}
export async function POST(req:NextRequest){
 const code=cleanCode((await req.json().catch(()=>null))?.code);if(!code)return json({error:'Entrez votre code d’accès.'},400);
 try{
  const r=await openMedia(code,true);
  if(r.wait)return json({error:'Trop d’essais. Réessayez dans dix minutes.'},429);
  if(!r.unlocked)return json({error:'Code invalide ou désactivé.'},401);
  const res=json(r);res.cookies.set(CODE_COOKIE,code,{...cookie,maxAge:60*60*24*30});return res;
 }catch{return json({error:'La médiathèque est momentanément indisponible.'},503);}
}
export async function DELETE(){const res=json({ok:true});res.cookies.set(CODE_COOKIE,'',{...cookie,maxAge:0});return res;}
