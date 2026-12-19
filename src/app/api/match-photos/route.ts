import {NextRequest,NextResponse} from 'next/server';
export const dynamic='force-dynamic';
const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
function config(){
 const base=(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||'').replace(/\/+$/,'');
 const key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||'';
 if(!base||!key)throw new Error('Service indisponible');
 return {base,headers:{apikey:key,...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{})}};
}
async function rpc(name:string,args:Record<string,unknown>){
 const {base,headers}=config();const r=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw new Error('Dépôt impossible : code, ouverture ou limite à vérifier.');
 return r.json();
}
const json=(value:unknown,status=200)=>NextResponse.json(value,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(req:NextRequest){
 const query=req.nextUrl.searchParams,photo=query.get('photo'),match=query.get('match'),team=query.get('team');
 try{
  if(photo&&uuid.test(photo)){
   const {base,headers}=config();
   const r=await fetch(base+'/storage/v1/object/authenticated/ah-match-photos/approved/'+photo+'.jpg',{headers,cache:'no-store',signal:AbortSignal.timeout(8000)});
   if(!r.ok)return json({error:'Photo indisponible'},404);
   return new NextResponse(r.body,{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store','Content-Security-Policy':"default-src 'none'; sandbox"}});
  }
  if((!!match===!!team)||!uuid.test(match||team||''))return json({error:'Identifiant invalide'},400);
  const [images,open]=await Promise.all([rpc('ah_photo_gallery',{p_match:match,p_team:team}),match?rpc('ah_photo_window_open',{p_match:match}):Promise.resolve(false)]);
  return json({open:open===true,images:Array.isArray(images)?images:[]});
 }catch{return json({error:'Galerie temporairement indisponible'},503)}
}
export async function POST(req:NextRequest){
 const match=req.headers.get('x-match-id')||'',code=req.headers.get('x-photo-code')||'',consent=req.headers.get('x-consent')==='yes';
 if(!uuid.test(match)||!/^[A-F0-9]{12}$/i.test(code)||!consent||req.headers.get('content-type')!=='image/jpeg')return json({error:'Code ou photo invalide.'},400);
 const length=Number(req.headers.get('content-length')||0);if(length>350000)return json({error:'Photo trop volumineuse.'},413);
 try{
  const reader=req.body?.getReader();if(!reader)return json({error:'Photo manquante.'},400);
  const parts:Uint8Array[]=[];let total=0;
  while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>350000){await reader.cancel();return json({error:'Photo trop volumineuse.'},413)}parts.push(value)}
  const data=new Uint8Array(total);let offset=0;for(const p of parts){data.set(p,offset);offset+=p.length}
  if(total<4||data[0]!==255||data[1]!==216||data[total-2]!==255||data[total-1]!==217)return json({error:'JPEG invalide.'},400);
  const id=await rpc('ah_photo_reserve',{p_match:match,p_code:code,p_consent:consent});if(typeof id!=='string'||!uuid.test(id))throw new Error();
  const {base,headers}=config();
  const upload=await fetch(base+'/storage/v1/object/ah-match-photos/pending/'+id+'.jpg',{method:'POST',headers:{...headers,'Content-Type':'image/jpeg','x-upsert':'false'},body:data,signal:AbortSignal.timeout(12000)});
  if(!upload.ok)throw new Error();
  if(await rpc('ah_photo_finish',{p_id:id})!==true)throw new Error();
  return json({ok:true});
 }catch{return json({error:'Envoi non confirmé. Vérifiez le code, la période de dépôt et la connexion.'},400)}
}
