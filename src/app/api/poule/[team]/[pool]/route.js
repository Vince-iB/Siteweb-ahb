import {getSite} from '@/lib/site';
import {poolTables,poolBase,poolId} from '@/lib/poolData';
export const maxDuration=30;
export async function GET(req,{params}){
 const {team,pool}=await params;
 const site=await getSite();
 const g=site.standings.find(g=>g.team_id===team&&String(g.pool_id)===pool&&poolId(g)===pool);
 const name=g?.rows.find(r=>r.own)?.federal_name;
 if(!name)return Response.json(null,{status:404});
 try{
  const result=await poolTables(poolBase(g.source_url),name);
  return Response.json(result,{headers:{'Cache-Control':'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600'}});
 }catch{return Response.json(null,{status:503})}
}
