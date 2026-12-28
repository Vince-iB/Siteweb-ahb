import sharp from 'sharp';
import {getTaniere} from '@/lib/taniereData';
const nosniff={'X-Content-Type-Options':'nosniff'};
/** Image du lien partagé : la photo entière, au format attendu par WhatsApp et Facebook. */
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params,photo=(await getTaniere()).photos.find(p=>p.id===id);
 if(!photo||!photo.image.startsWith('https://regie-assets.avignonhandball.fr/files/'))return new Response('Photo indisponible',{status:404,headers:nosniff});
 try{
  const r=await fetch(photo.image,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();
  const image=await sharp(await r.arrayBuffer()).rotate().resize({width:1200,height:630,fit:'contain',background:'#0b2854'}).flatten({background:'#0b2854'}).jpeg({quality:80}).toBuffer();
  // Courte durée : une photo retirée par le club disparaît en quelques minutes.
  return new Response(new Uint8Array(image),{headers:{...nosniff,'Content-Type':'image/jpeg','Cache-Control':'public, max-age=300, s-maxage=300'}});
 }catch{return new Response(null,{status:302,headers:{Location:photo.image,'Cache-Control':'no-store'}});}
}
