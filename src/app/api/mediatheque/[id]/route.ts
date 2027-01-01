import {NextRequest,NextResponse} from 'next/server';
import {mediaUrl,savedCode} from '@/lib/mediathequeAccess';
import {isUuid} from '@/lib/mediatheque';
export const dynamic='force-dynamic';
/** Ouvre le lien si le code de l'appareil y donne droit ; sinon, la page où entrer le code. `?copie` rend l'adresse au bouton « Copier ». */
export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;let url:unknown=null;
 if(isUuid(id))try{url=await mediaUrl(id,await savedCode());}catch{}
 const ok=typeof url==='string'&&/^https?:\/\//i.test(url);
 const res=req.nextUrl.searchParams.has('copie')?NextResponse.json(ok?{url}:{error:'Lien indisponible.'},{status:ok?200:403}):NextResponse.redirect(ok?url as string:new URL('/mediatheque',req.url),302);
 res.headers.set('Cache-Control','no-store');res.headers.set('Referrer-Policy','no-referrer');return res;
}
