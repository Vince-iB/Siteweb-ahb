import {NextRequest,NextResponse} from 'next/server';
import {reply,wallEntry} from '@/lib/taniereHistoire.js';
import {taniereRpc} from '@/lib/taniereData';
export const dynamic='force-dynamic';
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
const reason=(e:unknown)=>{const m=e instanceof Error?e.message:'';return m.startsWith('Limite')?'Beaucoup d’envois en ce moment. Réessayez un peu plus tard.':m.startsWith('Dépôt fermé')?'Les envois sont fermés pour le moment.':'Envoi non confirmé. Vérifiez votre connexion et réessayez.'};
/** Une patte sur le mur des anciens, ou une réponse à une énigme. Le club relit avant toute publication. */
export async function POST(req:NextRequest){
 if(Number(req.headers.get('content-length')||0)>8000)return json({error:'Message trop long.'},413);
 let v:Record<string,unknown>;try{v=await req.json();if(!v||typeof v!=='object')throw Error()}catch{return json({error:'Envoi illisible.'},400)}
 // Champ invisible : seul un robot le remplit.
 if(v.site)return json({ok:true});
 let call:[string,Record<string,unknown>];
 try{
  if(v.kind==='wall'){const w=wallEntry(v);call=['add_wall',{p_name:w.name,p_role:w.role,p_from:w.from,p_to:w.to}];}
  else{const r=reply(v);call=['add_reply',{p_topic:r.topic,p_body:r.body,p_author:r.author}];}
 }catch(e){return json({error:(e as Error).message},400)}
 try{await taniereRpc(...call);return json({ok:true})}catch(e){return json({error:reason(e)},400)}
}
