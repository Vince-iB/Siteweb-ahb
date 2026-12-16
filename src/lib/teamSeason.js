import {poolId} from './poolData.js';
export function seasonGames(matches){
 const seen=new Set(),out=[];
 for(const m of matches){
  if(seen.has(m.id)||!m.match_date||!['home','away'].includes(m.team_side)||![m.home_score,m.away_score].every(n=>Number.isInteger(n)&&n>=0)||/annul|report|forfait|pénalité/i.test(m.match_status||''))continue;
  const h=m.team_side==='home',a=h?m.home_score:m.away_score,b=h?m.away_score:m.home_score;
  seen.add(m.id);
  out.push({id:m.id,pool:poolId(m),date:m.match_date,logo:h?m.away_logo:m.home_logo,clubLogo:h?m.home_logo:m.away_logo,opponent:h?m.away_name:m.home_name,a,b,d:a-b,label:m.home_name+' '+m.home_score+' – '+m.away_score+' '+m.away_name});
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
