'use client';
import Link from 'next/link';
import {Fragment,useState,useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {Container} from '@/components/ui/Container';
import {NativeText} from '@/components/site/VisualPage';
import {matchHref} from '@/lib/navigationContext';
import {mediaLabel} from '@/lib/matchVideos';
import '@/components/site/videos.css';
import {Crest} from '@/components/site/Crest';
import {homePulse,ownResult,parisDay,parisClock} from '@/lib/homePulse';
import type {SiteMatch,SiteTeam} from '@/lib/site';

const labelDate=(date:string,withDay=false)=>new Intl.DateTimeFormat('fr-FR',{...(withDay?{weekday:'long'}:{}),day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
// L’année n’est précisée que si elle diffère de l’année en cours (période des fêtes).
const spanYear=(date:string,day:string)=>date.slice(0,4)===day.slice(0,4)?'':' '+date.slice(0,4);
function MatchRow({m,teams,result}:{m:SiteMatch;teams:SiteTeam[];result:boolean}){
 const team=teams.find(t=>t.id===m.team_id);
 const known=m.team_side==='home'||m.team_side==='away';
 const other=m.team_side==='home'?'away':'home';
 const opponent=known?(other==='away'?m.away_name:m.home_name):m.home_name+' – '+m.away_name;
 const logo=known?(other==='away'?m.away_logo:m.home_logo):undefined;
 const score=result?ownResult(m):null;
 const value=result?score?.text||'En attente':m.match_time?.slice(0,5).replace(':','h')||'À conf.';
 const outcome=score?.outcome;
 const meaning=outcome==='win'?'Victoire':outcome==='loss'?'Défaite':outcome==='draw'?'Match nul':'';
 const side=m.team_side==='home'?'Domicile':m.team_side==='away'?'Extérieur':'Lieu à confirmer';
 const ownLogo=m.team_side==='home'?m.home_logo:m.team_side==='away'?m.away_logo:undefined;
 const ownName=m.team_side==='home'?m.home_name:m.away_name;
 return <Link href={matchHref(m.slug||m.id,'/#ah-weekend')} className="ah-weekend-match" aria-label={[team?.name||'Équipe',opponent,result?value+' '+meaning:value,side,...(mediaLabel(m)?[mediaLabel(m)+' disponible']:[]),'Fiche du match'].join(' · ')}>
  <span className="ah-weekend-category">{known&&<span className="ah-weekend-crest"><Crest url={ownLogo} name={ownName}/></span>}<strong>{team?.name||'Équipe'}</strong></span>
  <span className="ah-weekend-opponent">{known&&<span className="ah-weekend-crest"><Crest url={logo} name={opponent}/></span>}<span className="ah-weekend-opponent-text"><strong>{opponent}</strong><small>{result?side:[m.venue||m.city].filter(Boolean).join('')||'Lieu à confirmer'}</small></span></span>
  <span className={'ah-weekend-value ah-weekend-'+(result?(outcome||'unknown'):'time')}><strong>{value}</strong>{result&&meaning&&<small>{meaning}</small>}{mediaLabel(m)&&<span className="ah-video-badge"><i className={m.videos?'fa-solid fa-circle-play':'fa-solid fa-images'} aria-hidden="true"/> {mediaLabel(m)}</span>}</span>
 </Link>;
}
function Days({matches,teams,result=false}:{matches:SiteMatch[];teams:SiteTeam[];result?:boolean}){
 return <div className="ah-weekend-days">{matches.map((m,i)=><Fragment key={m.id}>{(i===0||matches[i-1].match_date!==m.match_date)&&<h4 className="ah-weekend-day"><span>{labelDate(m.match_date!,true)}</span></h4>}<MatchRow m={m} teams={teams} result={result}/></Fragment>)}</div>;
}
export function HomePulse({matches,teams,day,clock='00:00',complete}:{matches:SiteMatch[];teams:SiteTeam[];day:string;clock?:string;complete:boolean}){
 const router=useRouter();const [now,setNow]=useState({day,clock});
 useEffect(()=>{const tick=()=>{const t=new Date();setNow({day:parisDay(t),clock:parisClock(t)})};tick();const id=setInterval(tick,15000);const refresh=setInterval(()=>{if(document.visibilityState==='visible'&&[0,6].includes(new Date(parisDay()+'T12:00:00Z').getUTCDay()))router.refresh()},120000);return()=>{clearInterval(id);clearInterval(refresh)}},[router]);
 const pulse=homePulse(matches,now.day,now.clock);
 return <section id="ah-weekend" className="ah-weekend-section scroll-mt-24"><Container className="ah-weekend-frame"><div className="ah-weekend-card">
  <div className="ah-weekend-heading"><h2><NativeText field="matchTitle">AH’WEEK-END</NativeText></h2><div className="ah-weekend-actions"><Link href="/matchs"><i className="fa-solid fa-calendar-days" aria-hidden="true"/> Calendrier complet</Link><Link href="/la-horde"><i className="fa-solid fa-map-location-dot" aria-hidden="true"/> Sur les traces de la Horde</Link></div></div>
  {!complete&&<p className="ah-weekend-notice">Certaines rencontres ne sont pas encore disponibles.</p>}
  <div className="ah-weekend-columns">
   <section className="ah-weekend-panel" aria-labelledby="home-annonces"><header className="ah-weekend-panel-header"><h3 id="home-annonces">PROCHAINS MATCHS</h3><span>{labelDate(pulse.announcementFrom===pulse.programme[0]?.match_date?pulse.announcementFrom:pulse.saturday)} – {labelDate(pulse.sunday)}{spanYear(pulse.sunday,now.day)}</span></header>
    {pulse.groups.map(g=><div key={g.side} className="ah-weekend-side-group"><h4 className="ah-weekend-side"><i aria-hidden="true" className={g.side==='home'?'fa-solid fa-house':g.side==='away'?'fa-solid fa-location-arrow':'fa-solid fa-location-dot'}/> {g.label}</h4><Days matches={g.matches} teams={teams}/></div>)}
    {!pulse.programme.length&&<p className="ah-weekend-empty">Aucune rencontre annoncée pour ce week-end.</p>}
    <div className="ah-weekend-desktop-extra">
     {pulse.weeks.map(w=><div key={w.start} className="ah-weekend-future-week"><h4 className="ah-weekend-future-title">Du {labelDate(w.matches[0].match_date!)} au {labelDate(w.end)}</h4>{w.groups.map(g=><div key={g.side} className="ah-weekend-side-group"><h4 className="ah-weekend-side"><i aria-hidden="true" className={g.side==='home'?'fa-solid fa-house':g.side==='away'?'fa-solid fa-location-arrow':'fa-solid fa-location-dot'}/> {g.label}</h4><Days matches={g.matches} teams={teams}/></div>)}</div>)}
     <Link className="ah-weekend-more" href={pulse.nextDate?'/matchs?week='+encodeURIComponent(pulse.nextDate):'/matchs'}>{pulse.nextDate?'Voir les rencontres suivantes':'Calendrier complet'}</Link>
    </div>
    <Link className="ah-weekend-more ah-weekend-mobile-more" href="/matchs">Toutes les rencontres</Link>
   </section>
   <section className="ah-weekend-panel" aria-labelledby="home-resultats"><header className="ah-weekend-panel-header"><h3 id="home-resultats">LES RÉSULTATS</h3><span>{labelDate(pulse.resultFrom===pulse.results[0]?.match_date?pulse.resultFrom:pulse.resultSaturday)} – {labelDate(pulse.resultSunday)}{spanYear(pulse.resultSunday,now.day)}</span></header>
    <p className="ah-weekend-progress">{pulse.scoreCount} {pulse.scoreCount===1?'score publié':'scores publiés'}{complete&&pulse.resultTotal>0?' / '+pulse.resultTotal:''}</p>
    {pulse.results.length?<Days matches={pulse.results} teams={teams} result/>:<p className="ah-weekend-empty">Les résultats seront affichés dès qu’ils seront disponibles.</p>}
    <Link className="ah-weekend-more" href="/matchs?mode=resultats">Tous les résultats</Link>
   </section>
  </div>
 </div></Container></section>;
}
