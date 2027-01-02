import {NextRequest,NextResponse} from 'next/server';
import {sendDeposit} from '@/lib/regieDeposit';
import {getSite,today} from '@/lib/site';
import {supabasePublic} from '@/lib/taniereData';
import {trialWeekend} from '@/lib/weekendPhotos.js';
export const maxDuration=30;
export const dynamic='force-dynamic';
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i,MAX=350000;
// Hors production, rien n'est envoyé : la base est commune avec le site en ligne.
const trial=()=>process.env.VERCEL_ENV!=='production';
const json=(value:unknown,status=200,cache='no-store')=>NextResponse.json(value,{status,headers:{'Cache-Control':cache}});
async function rpc(name:string,args:Record<string,unknown>={}){
 const {base,headers}=supabasePublic();
 const r=await fetch(`${base}/rest/v1/rpc/ah_weekend_photo_${name}`,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {message?:string}|null)?.message||'Service indisponible');
 return r.json();
}
const reason=(e:unknown)=>{const m=e instanceof Error?e.message:'';return m.startsWith('Limite')?'Le club a déjà assez de photos pour ce match. Merci !':m.startsWith('Envoi fermé')?'Les envois sont ouverts du samedi matin au lundi midi.':m.startsWith('Match introuvable')?'Ce match n’est plus dans la liste. Actualisez la page.':'La photo n’est pas partie. Vérifiez la connexion et réessayez.';};
export async function GET(){
 try{
  if(trial()){const d=await getSite('sport');return json({open:true,trial:true,matches:trialWeekend(d.matches,d.teams,today())});}
  // Une minute en mémoire pour tous les visiteurs : le lien du bas de page interroge peu la base.
  return json(await rpc('page'),200,'public, max-age=0, s-maxage=60');
 }catch{return json({error:'Les matchs ne se chargent pas. Réessayez dans un instant.'},503);}
}
export async function POST(req:NextRequest){
 if(Number(req.headers.get('content-length')||0)>MAX+20000)return json({error:'Photo trop volumineuse.'},413);
 let form:FormData;try{form=await req.formData();}catch{return json({error:'Envoi illisible.'},400);}
 // Champ invisible : seul un robot le remplit.
 if(form.get('site'))return json({ok:true});
 const match=String(form.get('match')||''),file=form.get('file');
 if(!uuid.test(match)||form.get('consent')!=='yes')return json({error:'Cochez la case avant d’envoyer.'},400);
 if(!(file instanceof Blob)||!file.size)return json({error:'Choisissez une photo.'},400);
 if(file.size>MAX)return json({error:'Photo trop volumineuse.'},413);
 const data=new Uint8Array(await file.arrayBuffer()),n=data.length;
 if(n<4||data[0]!==255||data[1]!==216||data[n-2]!==255||data[n-1]!==217)return json({error:'Photo non reconnue.'},400);
 if(trial())return json({ok:true,trial:true});
 try{const id=await rpc('reserve',{p_match:match,p_consent:true});if(typeof id!=='string'||!uuid.test(id))throw Error();await sendDeposit('match',id,data);return json({ok:true});}
 catch(e){return json({error:reason(e)},400);}
}
