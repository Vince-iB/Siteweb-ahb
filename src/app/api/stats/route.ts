import {NextResponse} from 'next/server';
import {botAgent} from '@/lib/pageMetrics';
import {cleanEvents} from '@/lib/statsModel';
const MAX=12000,done=(status=204)=>new NextResponse(null,{status,headers:{'Cache-Control':'no-store'}});
/** Transmet des totaux anonymes à la base. Ni adresse IP, ni navigateur, ni adresse de provenance ne sont transmis. */
export async function POST(request:Request){
 const origin=request.headers.get('origin'),site=request.headers.get('sec-fetch-site');
 if(!origin||origin!==new URL(request.url).origin||(site&&site!=='same-origin')||botAgent(request.headers.get('user-agent')||'')||request.headers.get('dnt')==='1'||request.headers.get('sec-gpc')==='1')return done(403);
 if(!request.headers.get('content-type')?.startsWith('application/json')||Number(request.headers.get('content-length')||0)>MAX)return done(400);
 let events;try{const raw=await request.text();if(raw.length>MAX)return done(400);events=cleanEvents(JSON.parse(raw))}catch{return done(400)}
 if(!events.length)return done(400);
 const base=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,token=process.env.AH_SITE_METRICS_TOKEN||null;
 // Sans jeton, la base range les totaux avec les essais. La production doit donc toujours en avoir un.
 if(!base||!key||(!token&&process.env.VERCEL_ENV==='production'))return done(503);
 try{const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/rpc/ah_stats_record',{method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(!key.startsWith('sb_publishable_')?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({p_token:token,p_events:events}),cache:'no-store',signal:AbortSignal.timeout(3500)});return done(r.ok?204:503)}catch{return done(503)}
}
