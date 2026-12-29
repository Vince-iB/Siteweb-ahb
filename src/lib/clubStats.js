import {teamSummary} from './teamOverview.js';
import {phaseGroups,seasonGames} from './teamSeason.js';
/** Bilan de la saison, équipe par équipe puis pour tout le club.
 * La place vient du classement officiel de la phase la plus récente ; les autres chiffres, des matchs joués.
 * @param {{teams:any[],matches:any[],standings:any[]}} data @param {string} today */
export function clubStats({teams,matches,standings},today){
 const year=Number(today.slice(0,4))-(Number(today.slice(5,7))<7?1:0),key=String(year)+String(year+1);
 const rows=teams.map(team=>{
  const own=matches.filter(m=>m.team_id===team.id),valid=new Set(seasonGames(own).map(g=>g.id)),sum=teamSummary(own.filter(m=>valid.has(m.id)));
  const tables=standings.filter(s=>s.team_id===team.id&&(!s.season||s.season.replace(/\D/g,'')===key));
  const phase=phaseGroups(own,tables,today).find(g=>g.ranking),table=tables.find(s=>String(s.pool_id)===phase?.id),place=table?.rows.find(r=>r.own);
  return {team,...sum,rank:place?.rank||0,outOf:place?table.rows.length:0};
 }).filter(r=>r.played>0||r.rank>0);
 const total=k=>rows.reduce((n,r)=>n+r[k],0);
 return {rows,season:`${year}-${year+1}`,total:{played:total('played'),wins:total('wins'),draws:total('draws'),losses:total('losses'),goalsFor:total('goalsFor'),goalsAgainst:total('goalsAgainst')}};
}
