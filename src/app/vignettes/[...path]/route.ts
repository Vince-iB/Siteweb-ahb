import sharp from 'sharp';
import {vignette} from '@/lib/vignettes.js';
import {supabasePublic} from '@/lib/taniereData';
const nosniff={'X-Content-Type-Options':'nosniff'};
export async function GET(_:Request,{params}:{params:Promise<{path:string[]}>}){
 const v=vignette((await params).path.join('/'));if(!v)return new Response('Image inconnue',{status:404,headers:nosniff});
 let source='';
 try{
  source=`${supabasePublic().base}/storage/v1/object/public/${v.path}`;
  const r=await fetch(source,{cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(!r.ok)return new Response('Image indisponible',{status:404,headers:nosniff});
  const image=await sharp(await r.arrayBuffer()).rotate().resize({width:v.width,height:v.width,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toBuffer();
  // Le nom du fichier change à chaque remplacement dans la Régie : la copie peut être gardée longtemps.
  return new Response(new Uint8Array(image),{headers:{...nosniff,'Content-Type':'image/webp','Cache-Control':'public, max-age=604800, s-maxage=2592000'}});
 }catch{
  // Copie impossible : l'original reste affiché.
  return source?new Response(null,{status:302,headers:{Location:source,'Cache-Control':'no-store'}}):new Response('Image indisponible',{status:503,headers:nosniff});
 }
}
