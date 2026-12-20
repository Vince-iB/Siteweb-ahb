import {poolId,poolBase,overview} from '../../lib/poolData.js';
import {Form} from './SeasonPanel';
const key=s=>String(s||'').trim().toUpperCase();
export default async function BeforeMatch({match,groups}){
 const id=poolId(match),group=groups.find(g=>g.team_id===match.team_id&&String(g.pool_id)===id&&poolBase(g.source_url)===poolBase(match.source_url));
 if(!group||!id||/annul/i.test(match.match_status||''))return null;
 const pair=['home','away'].map(side=>{
  const rows=group.rows.filter(r=>r.own&&match.team_side===side||key(r.team_name)===key(match[side+'_name'])||key(r.federal_name)===key(match[side+'_name']));
  return rows.length===1?rows[0]:null;
 });
 if(!pair[0]||!pair[1]||pair[0]===pair[1])return null;
 const live=pair.every(t=>t.goals_for!=null&&t.goals_against!=null)?[]:await overview(poolBase(group.source_url)).then(v=>v.rows).catch(()=>[]);
 const metrics=pair.map(t=>{
  const row=live.find(v=>key(v.name)===key(t.federal_name)&&v.played===t.played&&v.diff===t.difference&&v.wins===t.wins);
  const average=n=>n!=null&&t.played?(n/t.played).toLocaleString('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1}):null;
  return [t.rank,t.points,t.played,t.wins,t.draws,t.losses,t.played&&t.wins!=null?Math.round(t.wins*100/t.played)+' %':null,average(t.goals_for??row?.gf),average(t.goals_against??row?.ga),t.difference>0?'+'+t.difference:t.difference];
 });
 return <section className="ah-season ah-before-match"><h2>Avant-match</h2>
 <small>Classement FFHandball du {new Date(group.captured_at).toLocaleDateString('fr-FR')} · {match.pool_name}</small>
 <table className="ah-duel"><thead><tr><th>{match.home_name}</th><th>Comparatif</th><th>{match.away_name}</th></tr></thead>
 <tbody>{['Classement','Points officiels','Matchs joués','Victoires','Nuls','Défaites','Taux de victoire','Buts marqués / match','Buts encaissés / match','Différence de buts'].map((name,i)=>metrics.every(r=>r[i]!=null)&&<tr key={name}><td>{metrics[0][i]}</td><th scope="row">{name}</th><td>{metrics[1][i]}</td></tr>)}
 {group.rows.some(r=>r.own)&&<Form team={match.team_id} pool={id} names={pair.map(t=>t.federal_name)}/>}
 </tbody></table>
 {pair.some(t=>t.points!==3*t.wins+2*t.draws+t.losses)&&<small>Le total officiel diffère du barème sportif standard. Les points publiés par la Fédération sont conservés.</small>}
 {group.rows.some(r=>r.own)&&<p className="ah-match-form-legend">Du plus ancien au plus récent · V victoire · N nul · D défaite</p>}
 </section>
}
