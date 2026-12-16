// Public FFHandball components only. Never fetch a client-supplied URL.
export function poolBase(value){
 const hit=String(value||'').match(/^https:\/\/(?:www\.)?ffhandball\.fr(\/competitions\/saison-\d{4}-\d{4}-\d+\/(?:[\w-]+\/){1,3}poule-\d+\/)/);
 return hit?'https://www.ffhandball.fr'+hit[1]:'';
}
export const poolId=m=>poolBase(m.source_url).match(/poule-(\d+)/)?.[1]||'';
export const round=m=>Number(m.round_name?.match(/(?:journée|j)\s*(\d+)/i)?.[1]||0);
const num=v=>v!=null&&/^\d+$/.test(String(v))?Number(v):null;
export function components(html){
 const out={};
 for(const [tag] of html.matchAll(/<smartfire-component\b[^>]*>/gi)){
  const name=tag.match(/\bname=["']competitions---(poule-selector|classement|rencontre-list)["']/)?.[1];
  if(!name)continue;
  const raw=tag.match(/\battributes=(["'])(.*?)\1/s)?.[2];
  if(raw)try{out[name]=JSON.parse(raw.replace(/&(#x[\da-f]+|#\d+|quot|amp|lt|gt|apos);/gi,(_,k)=>k[0]==='#'?String.fromCodePoint(Number(k.slice(1).replace(/^x/i,'0x'))):({quot:'"',amp:'&',lt:'<',gt:'>',apos:"'"})[k]));}catch{}
 }
 return out;
}
async function page(base,tail){
 if(!base||poolBase(base)!==base)return {};
 const r=await fetch(base+tail,{redirect:'error',signal:AbortSignal.timeout(5500),next:{revalidate:3600}});
 if(!r.ok)throw Error('FFH');
 return components(await r.text());
}
export async function overview(base){
 const data=await page(base,'classements/');
 const selector=data['poule-selector'],id=base.match(/poule-(\d+)/)?.[1];
 const p=selector?.poules?.find(x=>String(x.ext_pouleId)===id)||selector?.selected_poule;
 const days=typeof p?.journees==='string'?JSON.parse(p.journees):p?.journees;
 const rows=(data.classement?.classements||[]).filter(r=>!p?.id||String(r.pouleId)===String(p.id)).map(r=>({
  id:String(r.equipeId),name:r.equipe_libelle,rank:num(r.place),points:Number(r.point),played:num(r.joue),wins:num(r.gagne),draws:num(r.nul),losses:num(r.perdu),gf:num(r.butPlus),ga:num(r.butMoins),diff:Number(r.diff)
 }));
 return {rows,days:Array.isArray(days)&&String(p.ext_pouleId)===id?days:[]};
}
export function tables(rows,games,own){
 const teams=new Map(rows.map(r=>[r.id,r]));
 if(rows.length<2||teams.size!==rows.length||!teams.has(own))return null;
 const fresh=()=>rows.map(r=>({id:r.id,name:r.name,pts:0,j:0,v:0,n:0,d:0,gf:0,ga:0}));
 const home=fresh(),away=fresh(),all=fresh(),history=[],seen=new Set();
 const update=(list,id,a,b)=>{
  const t=list.find(t=>t.id===id);t.j++;t.gf+=a;t.ga+=b;t.pts+=a>b?3:a===b?2:1;t[a>b?'v':a===b?'n':'d']++;
 };
 const sorted=list=>list.sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.name.localeCompare(b.name,'fr'));
 for(const j of [...new Set(games.map(g=>g.j))].sort((a,b)=>a-b)){
  let match;
  for(const g of games.filter(g=>g.j===j)){
   if(seen.has(g.id))continue;
   seen.add(g.id);
   if(!teams.has(g.h)||!teams.has(g.a)||g.h===g.a)return null;
   update(home,g.h,g.x,g.y);update(away,g.a,g.y,g.x);update(all,g.h,g.x,g.y);update(all,g.a,g.y,g.x);
   if(g.h===own||g.a===own)match=g;
  }
  if(match)history.push({j,rank:sorted(all).findIndex(t=>t.id===own)+1,label:teams.get(own).name+' '+(match.h===own?match.x:match.y)+' – '+(match.h===own?match.y:match.x)+' '+teams.get(match.h===own?match.a:match.h).name});
 }
 // Incomplete or administratively changed scores must not yield a misleading table.
 if(!history.length||all.some(t=>{const r=teams.get(t.id);return t.j!==r.played||t.v!==r.wins||t.n!==r.draws||t.d!==r.losses||t.gf!==r.gf||t.ga!==r.ga}))return null;
 // Only the current federal table is available. Earlier rounds are estimates.
 const current=teams.get(own);
 if(Number.isInteger(current.rank)&&current.rank>=1&&current.rank<=rows.length&&history.length===current.played){
  const last=history[history.length-1];
  last.estimatedRank=last.rank;
  last.rank=current.rank;
  last.official=true;
 }
 const form={};
 for(const t of rows)form[t.name]=games.filter(g=>g.a===t.id||g.h===t.id).sort((a,b)=>a.date.localeCompare(b.date)||a.j-b.j).slice(-5).map(g=>g.x===g.y?'N':(g.x>g.y)===(g.h===t.id)?'V':'D');
 return {home:sorted(home),away:sorted(away),history,own,form};
}
export async function poolTables(base,ownName){
 const {rows,days}=await overview(base);
 const own=rows.find(r=>r.name===ownName)?.id;
 if(!own||!days.length)return null;
 const queue=days.filter(d=>d.date_debut<=new Date(Date.now()+86400000).toISOString().slice(0,10)).map(d=>num(d.journee_numero));
 if(queue.length>36||queue.some(j=>!j))return null;
 const games=[];
 async function worker(){
  while(queue.length){
   const j=queue.shift(),data=await page(base,'journee-'+j+'/');
   for(const r of data['rencontre-list']?.rencontres||[]){
    const score=v=>/^(PE|FO)$/i.test(String(v))?0:num(v);
    const x=score(r.equipe1Score),y=score(r.equipe2Score);
    if(!r.ext_rencontreId||num(r.journeeNumero)!==j||x==null||y==null||x+y===0)continue;
    games.push({j,date:String(r.date||''),id:String(r.ext_rencontreId),h:String(r.equipe1Id),a:String(r.equipe2Id),x,y});
   }
  }
 }
 await Promise.all([worker(),worker(),worker()]);
 return tables(rows,games,own);
}
