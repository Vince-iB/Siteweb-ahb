import {NextRequest,NextResponse} from 'next/server';
import {deposit} from '@/lib/taniere.js';
import {taniereRpc} from '@/lib/taniereData';
import {sendDeposit} from '@/lib/regieDeposit';
export const maxDuration=30;
export const dynamic='force-dynamic';
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const MAX=350000;
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
const known=/^(Dépôt fermé|Limite|Date invalide|Encadré introuvable)/;
const reason=(e:unknown)=>{const m=e instanceof Error?e.message:'';return known.test(m)?(m.startsWith('Limite')?'Beaucoup d’envois en ce moment. Réessayez un peu plus tard.':m+'.'):'Envoi non confirmé. Vérifiez votre connexion et réessayez.'};
export async function POST(req:NextRequest){
 if(Number(req.headers.get('content-length')||0)>MAX+20000)return json({error:'Photo trop volumineuse.'},413);
 let form:FormData;try{form=await req.formData()}catch{return json({error:'Envoi illisible.'},400)}
 const get=(k:string)=>{const v=form.get(k);return typeof v==='string'?v:''};
 // Champ invisible : seul un robot le remplit.
 if(get('site'))return json({ok:true});
 const photo=get('photo');
 if(photo){
  const body=get('body').trim(),author=get('author').trim();
  if(!uuid.test(photo)||!body||body.length>240||author.length>40)return json({error:'Écrivez votre souvenir en 240 caractères maximum.'},400);
  try{await taniereRpc('add_memory',{p_photo:photo,p_body:body,p_author:author});return json({ok:true})}catch(e){return json({error:reason(e)},400)}
 }
 let args;try{args=deposit({precision:get('precision'),date:get('date'),year:get('year'),title:get('title'),event:get('event'),anecdote:get('anecdote'),author:get('author'),consent:get('consent')})}catch(e){return json({error:(e as Error).message},400)}
 const file=form.get('file');if(!(file instanceof Blob)||!file.size)return json({error:'Choisissez une photo.'},400);
 if(file.size>MAX)return json({error:'Photo trop volumineuse.'},413);
 const data=new Uint8Array(await file.arrayBuffer()),n=data.length;
 if(n<4||data[0]!==255||data[1]!==216||data[n-2]!==255||data[n-1]!==217)return json({error:'Photo non reconnue.'},400);
 try{
  const id=await taniereRpc('reserve',args);if(typeof id!=='string'||!uuid.test(id))throw Error();
  await sendDeposit('taniere',id,data);
  return json({ok:true});
 }catch(e){return json({error:reason(e)},400)}
}
