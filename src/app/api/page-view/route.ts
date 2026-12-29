import {NextResponse} from 'next/server';
import {getSite} from '@/lib/site';
import {findMatch,findTeam} from '@/lib/teamLinks';
import {metricsPath,botAgent} from '@/lib/pageMetrics';
const done=(status=204)=>new NextResponse(null,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 const origin=request.headers.get('origin'),site=request.headers.get('sec-fetch-site');
 if(!origin||origin!==new URL(request.url).origin||(site&&site!=='same-origin')||botAgent(request.headers.get('user-agent')||'')||request.headers.get('dnt')==='1'||request.headers.get('sec-gpc')==='1')return done(403);
 if(!request.headers.get('content-type')?.startsWith('application/json')||Number(request.headers.get('content-length')||0)>512)return done(400);
 let p;try{const raw=await request.text();if(raw.length>512)return done(400);p=JSON.parse(raw)}catch{return done(400)}
 if(!p||typeof p.path!=='string'||!['mobile','desktop'].includes(p.device))return done(400);
 let path=p.path==='/matchs?mode=resultats'?p.path:metricsPath(p.path);
 if(!path||path!==p.path)return done(400);
 // Les vues restent comptées sous l'identifiant : un changement de nom ne coupe pas les statistiques.
 const [,root,item]=path.split('/');
 if(item){
  const found=root==='equipes'?findTeam((await getSite('core')).teams,item):root==='matchs'?findMatch((await getSite('sport')).matches,item):root==='partenaires'?findTeam((await getSite('partners')).partners,item):root==='activites'?findTeam((await getSite('directory')).activities,item):undefined;
  if(found)path=`/${root}/${found.id}`;
 }
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 const token=process.env.AH_SITE_METRICS_TOKEN,env=process.env.VERCEL_ENV||(process.env.VERCEL_GIT_COMMIT_REF==='preview'?'preview':'');
 // Preview can use a limited anonymous counter; production requires the dedicated server credential.
 if(!base||!key||(!token&&env!=='preview'))return done(503);
 try{const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/'+(token?'ah_site_record_page_view':'ah_site_record_preview_view'),{method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(!key.startsWith('sb_publishable_')?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({p_path:path,p_device:p.device,...(token?{p_token:token}:{})}),cache:'no-store',signal:AbortSignal.timeout(3500)});return done(r.ok?204:503)}catch{return done(503)}
}
