import {NextRequest,NextResponse} from 'next/server';
import {savedCode,videoUrl} from '@/lib/videoAccess';
import {isUuid} from '@/lib/matchVideos';
export const dynamic='force-dynamic';
/** Ouvre la vidéo ou les photos si l'appareil y a droit ; sinon, la page où entrer le code. */
export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;let url:unknown=null;
 if(isUuid(id))try{url=await videoUrl(id,await savedCode());}catch{}
 const ok=typeof url==='string'&&/^https?:\/\//i.test(url),res=NextResponse.redirect(ok?url as string:new URL('/videos',req.url),302);
 res.headers.set('Cache-Control','no-store');res.headers.set('Referrer-Policy','no-referrer');return res;
}
