import {revalidateTag} from 'next/cache';
import {after} from 'next/server';
import {PUBLIC_TAG} from '@/lib/publicCache';
import {activeMember,allowedOrigin} from '@/lib/refreshAccess.js';
import {supabasePublic} from '@/lib/taniereData';
const headers=(request:Request)=>{const origin=allowedOrigin(request.headers.get('origin'));return {'Cache-Control':'no-store',Vary:'Origin',...(origin?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization','Access-Control-Allow-Methods':'POST','Access-Control-Max-Age':'86400'}:{})};};
export function OPTIONS(request:Request){return new Response(null,{status:204,headers:headers(request)});}
// Appelée par la Régie après un enregistrement : les lectures gardées sont oubliées, la page suivante relit la base.
export async function POST(request:Request){
 const h=headers(request);
 try{
  const {base,headers:auth}=supabasePublic();
  if(!allowedOrigin(request.headers.get('origin'))||!await activeMember(request.headers.get('authorization'),base,auth.apikey))return new Response(null,{status:403,headers:h});
 }catch{return new Response(null,{status:503,headers:h});}
 revalidateTag(PUBLIC_TAG,{expire:0});
 // L'accueil est relu tout de suite, pour qu'aucun visiteur n'attende à la place du site.
 after(async()=>{await fetch(new URL('/',request.url),{cache:'no-store',signal:AbortSignal.timeout(15000)}).then(r=>r.arrayBuffer()).catch(()=>{});});
 return new Response(null,{status:204,headers:h});
}
