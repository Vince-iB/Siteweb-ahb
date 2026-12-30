import {NextResponse} from 'next/server';
import {botAgent} from '@/lib/pageMetrics';
import {cleanExperience} from '@/lib/experienceModel';
import {countedPath} from '@/lib/pagePath';
const MAX=16000,done=(status=204)=>new NextResponse(null,{status,headers:{'Cache-Control':'no-store'}});
/** Parcours et confort de lecture, en totaux. Ni adresse IP, ni navigateur, ni identifiant ne sont transmis à la base. */
export async function POST(request:Request){
 const origin=request.headers.get('origin'),site=request.headers.get('sec-fetch-site');
 if(!origin||origin!==new URL(request.url).origin||(site&&site!=='same-origin')||botAgent(request.headers.get('user-agent')||'')||request.headers.get('dnt')==='1'||request.headers.get('sec-gpc')==='1')return done(403);
 if(!request.headers.get('content-type')?.startsWith('application/json')||Number(request.headers.get('content-length')||0)>MAX)return done(400);
 let raw;try{const text=await request.text();if(text.length>MAX)return done(400);raw=cleanExperience(JSON.parse(text))}catch{return done(400)}
 const path=async(v:string)=>v.startsWith('/')?countedPath(v):v;
 const events=(await Promise.all(raw.map(async e=>e.k==='flow'?{...e,a:await path(e.a),b:await path(e.b)}:e.k==='page'?{...e,p:await path(e.p)}:e))).filter((e:Record<string,string>)=>e.k==='flow'?e.a&&e.b&&e.a!==e.b:e.k==='page'?!!e.p:true);
 if(!events.length)return done(raw.length?204:400);
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,token=process.env.AH_SITE_METRICS_TOKEN||null;
 if(!base||!key||(!token&&process.env.VERCEL_ENV==='production'))return done(503);
 try{const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_stats_experience',{method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(!key.startsWith('sb_publishable_')?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({p_token:token,p_events:events}),cache:'no-store',signal:AbortSignal.timeout(3500)});return done(r.ok?204:503)}catch{return done(503)}
}
