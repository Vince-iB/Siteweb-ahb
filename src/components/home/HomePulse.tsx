import Link from 'next/link';
import {Fragment} from 'react';
import {Container} from '@/components/ui/Container';
import {NativeText} from '@/components/site/VisualPage';
import {Crest} from '@/components/site/Crest';
import {homePulse,ownResult} from '@/lib/homePulse';
import type {SiteMatch,SiteTeam} from '@/lib/site';
import styles from './HomePulse.module.css';

const labelDate=(date:string,withDay=false)=>new Intl.DateTimeFormat('fr-FR',{...(withDay?{weekday:'long'}:{}),day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
function MatchRow({m,teams,result}:{m:SiteMatch;teams:SiteTeam[];result:boolean}){
 const team=teams.find(t=>t.id===m.team_id);
 const known=m.team_side==='home'||m.team_side==='away';
 const other=m.team_side==='home'?'away':'home';
 const opponent=known?(other==='away'?m.away_name:m.home_name):m.home_name+' – '+m.away_name;
 const logo=known?(other==='away'?m.away_logo:m.home_logo):undefined;
 const score=result?ownResult(m):null;
 const value=result?score?.text||'—':m.match_time?.slice(0,5).replace(':','h')||'À conf.';
 const outcome=score?.outcome;
 const meaning=outcome==='win'?'Victoire':outcome==='loss'?'Défaite':outcome==='draw'?'Match nul':'Score publié';
 const side=m.team_side==='home'?'Domicile':m.team_side==='away'?'Extérieur':'Lieu à confirmer';
 const ownLogo=m.team_side==='home'?m.home_logo:m.team_side==='away'?m.away_logo:undefined;
 const ownName=m.team_side==='home'?m.home_name:m.away_name;
 return <Link href={'/matchs/'+encodeURIComponent(m.id)} className={styles.match} aria-label={[team?.name||'Équipe',opponent,result?value+' '+meaning:value,side,'Fiche du match'].join(' · ')}>
  <span className={styles.category}>{known&&ownLogo&&<span className={styles.crest}><Crest url={ownLogo} name={ownName}/></span>}<strong>{team?.name||'Équipe'}</strong></span>
  <span className={styles.opponent}>{known&&<span className={styles.crest}><Crest url={logo} name={opponent}/></span>}<span className={styles.opponentText}><strong>{opponent}</strong><small>{result?side:[m.venue||m.city].filter(Boolean).join('')||'Lieu à confirmer'}</small></span></span>
  <span className={styles.value+' '+(result?styles[outcome||'unknown']:styles.time)}><strong>{value}</strong>{result&&<small>{meaning}</small>}</span>
 </Link>;
}
function Days({matches,teams,result=false}:{matches:SiteMatch[];teams:SiteTeam[];result?:boolean}){
 return <div className={styles.days}>{matches.map((m,i)=><Fragment key={m.id}>{(i===0||matches[i-1].match_date!==m.match_date)&&<h4 className={styles.day}><span>{labelDate(m.match_date!,true)}</span></h4>}<MatchRow m={m} teams={teams} result={result}/></Fragment>)}</div>;
}
export function HomePulse({matches,teams,day,complete}:{matches:SiteMatch[];teams:SiteTeam[];day:string;complete:boolean}){
 const pulse=homePulse(matches,day);
 return <section className={styles.section}><Container>
  <div className={styles.heading}><h2><NativeText field="matchTitle">AH’WEEK-END</NativeText></h2><Link href="/matchs">Calendrier complet →</Link></div>
  {!complete&&<p className={styles.notice}>Calendrier complet temporairement indisponible : données partielles.</p>}
  <div className={styles.columns}>
   <section className={styles.panel} aria-labelledby="home-annonces"><header className={styles.panelHeader}><h3 id="home-annonces">LES MATCHS</h3><span>{labelDate(pulse.announcementFrom===pulse.programme[0]?.match_date?pulse.announcementFrom:pulse.saturday)} – {labelDate(pulse.sunday)}</span></header>
    {pulse.groups.map(g=><div key={g.side} className={styles.sideGroup}><h4 className={styles.side}><i aria-hidden="true" className={g.side==='home'?'fa-solid fa-house':g.side==='away'?'fa-solid fa-location-arrow':'fa-solid fa-location-dot'}/> {g.label}</h4><Days matches={g.matches} teams={teams}/></div>)}
    {!pulse.programme.length&&<p className={styles.empty}>Aucune rencontre publiée pour ce week-end.</p>}
    <Link className={styles.more} href="/matchs">Toutes les rencontres →</Link>
   </section>
   <section className={styles.panel} aria-labelledby="home-resultats"><header className={styles.panelHeader}><h3 id="home-resultats">LES RÉSULTATS</h3><span>{labelDate(pulse.resultFrom===pulse.results[0]?.match_date?pulse.resultFrom:pulse.resultSaturday)} – {labelDate(pulse.resultSunday)}</span></header>
    <p className={styles.progress}>{pulse.results.length} {pulse.results.length===1?'score publié':'scores publiés'}{complete&&pulse.resultTotal>0?' / '+pulse.resultTotal:''} · Actualisés à chaque consultation</p>
    {pulse.results.length?<Days matches={pulse.results} teams={teams} result/>:<p className={styles.empty}>Les scores apparaîtront ici au fil des synchronisations.</p>}
    <Link className={styles.more} href="/matchs?mode=resultats">Tous les résultats →</Link>
   </section>
  </div>
 </Container></section>;
}
