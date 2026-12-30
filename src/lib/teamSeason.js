import {poolId} from './poolData.js';
export function seasonGames(matches){
 const seen=new Set(),out=[];
 for(const m of matches){
  if(seen.has(m.id)||!m.match_date||!['home','away'].includes(m.team_side)||![m.home_score,m.away_score].every(n=>Number.isInteger(n)&&n>=0)||/annul|report|forfait|pénalité/i.test(m.match_status||''))continue;
  const h=m.team_side==='home',a=h?m.home_score:m.away_score,b=h?m.away_score:m.home_score;
  seen.add(m.id);
  out.push({id:m.id,link:m.slug||m.id,pool:poolId(m)||String(m.pool_id||''),phase:m.phase_name||'',source:m.source_id||'',date:m.match_date,opponent:h?m.away_name:m.home_name,a,b,d:a-b,score:m.home_score+' – '+m.away_score,label:m.home_name+' '+m.home_score+' – '+m.away_score+' '+m.away_name});
 }
 return out.sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
}
export function records(games){
 const out=[];
 function best(title,value,eligible=()=>true){
  const pool=games.filter(eligible),v=Math.max(...pool.map(value));
  if(pool.length)out.push({title,links:pool.filter(g=>value(g)===v)});
 }
 best('Plus large victoire',g=>g.d,g=>g.d>0);
 best('Match le plus prolifique',g=>g.a+g.b);
 best('Meilleure défense',g=>-g.b);
 best('Meilleure attaque',g=>g.a);
 for(const [title,ok] of [['Victoires consécutives',g=>g.d>0],['Matchs sans défaite',g=>g.d>=0]]){
  let longest=[],current=[];
  for(const g of games){current=ok(g)?[...current,g]:[];if(current.length>longest.length)longest=current;}
  if(longest.length)out.push({title:title+' · '+longest.length,links:longest});
 }
 return out;
}
export function trend(games,key){
 return games.map((g,i)=>i<4?null:games.slice(i-4,i+1).reduce((s,t)=>s+t[key],0)/5);
}

// Build phase choices from the calendar before standings even exist. Pool IDs
// are external federation identities, never a repeated display name.
export function phaseGroups(matches,standings=[],day=''){
 const groups=new Map();const get=(id)=>{if(!groups.has(id))groups.set(id,{id,phases:new Set(),names:new Set(),competition:'',first:'',last:'',pending:false,played:0,ranking:false});return groups.get(id);};
 for(const m of matches){const id=poolId(m)||String(m.pool_id||'');if(!/^\d+$/.test(id))continue;const g=get(id);if(m.phase_name)g.phases.add(m.phase_name);if(m.pool_name)g.names.add(m.pool_name);if(m.match_date){if(!g.first||m.match_date<g.first)g.first=m.match_date;if(m.match_date>g.last)g.last=m.match_date;}if(m.home_score!=null&&m.away_score!=null)g.played++;else if(!/annul|forfait/i.test(m.match_status||'')&&(!m.match_date||m.match_date>=day))g.pending=true;}
 for(const s of standings){const id=String(s.pool_id||'');if(!/^\d+$/.test(id)||!Array.isArray(s.rows)||!s.rows.some(r=>r.own))continue;const g=get(id);g.competition=s.competition||'';if(!g.phases.size&&s.phase)g.phases.add(s.phase);g.ranking=true;}
 return [...groups.values()].map(g=>({id:g.id,label:[g.phases.size===1?[...g.phases][0]:g.competition,g.names.size===1?[...g.names][0]:'Poule FFH '+g.id].filter(Boolean).join(' · '),ranking:g.ranking,pending:g.pending,played:g.played,first:g.first,last:g.last})).sort((a,b)=>Number(b.pending)-Number(a.pending)||(b.last||b.first).localeCompare(a.last||a.first)||a.id.localeCompare(b.id));
}
export function phaseBoundaries(games,groups){return games.flatMap((g,i)=>{if(!i||!g.pool||!games[i-1].pool||games[i-1].pool===g.pool)return [];const before=games[i-1];const sameSource=g.source&&g.source===before.source;const bothPhases=/phase/i.test(g.phase)&&/phase/i.test(before.phase);const previousReturns=games.slice(i).some(m=>m.pool===before.pool);return !previousReturns&&(sameSource||bothPhases)?[{index:i,label:groups.find(p=>p.id===g.pool)?.label||g.phase||'Nouvelle phase'}]:[];});}
