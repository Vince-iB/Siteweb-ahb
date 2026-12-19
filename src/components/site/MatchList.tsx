import Link from 'next/link';
import {matchHref} from '@/lib/navigationContext';
import type {SiteMatch,SiteTeam} from '@/lib/site';
import {publicDateLabel as dateLabel} from '@/lib/publicDate';
import {Crest} from './Crest';
function routeLink(m:SiteMatch){const {latitude:lat,longitude:lon}=m;const coords=lat!=null&&lon!=null&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lon))&&Math.abs(Number(lat))<=90&&Math.abs(Number(lon))<=180;const dest=coords?`${lat},${lon}`:[m.venue,m.address,m.city].filter(Boolean).join(', ');return dest?`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`:undefined;}
export function MatchList({matches,teams=[],origin}:{matches:SiteMatch[];teams?:SiteTeam[];origin?:string}){return <div className="ah-match-grid">{!matches.length&&<p className="text-ink-muted">Aucune rencontre disponible.</p>}{matches.map(m=>{
 const scored=m.home_score!=null&&m.away_score!=null,team=teams.find(t=>t.id===m.team_id),route=routeLink(m);
 const own=m.team_side==='home'?m.home_score:m.team_side==='away'?m.away_score:null,other=m.team_side==='home'?m.away_score:m.team_side==='away'?m.home_score:null;
 const outcome=scored&&own!=null&&other!=null?(own>other?'Victoire':own<other?'Défaite':'Nul'):'';
 return <article key={m.id} className="ah-compact-match ah-match-card-v111">
 <div className="ah-match-card-meta"><strong>{team?.name||m.competition_name||'Rencontre'}</strong><span className="ah-compact-date"><i className="fa-regular fa-calendar" aria-hidden="true"/> {m.match_date?dateLabel(m.match_date):'Date à confirmer'} · {m.match_time?.slice(0,5)||'Horaire à confirmer'}</span><small>{[m.round_name,m.venue||m.city].filter(Boolean).join(' · ')}</small><div className="ah-match-card-actions"><Link className="ah-compact-detail" href={matchHref(m.id,origin)} aria-label={`Fiche du match ${m.home_name} – ${m.away_name}`}><i className="fa-solid fa-file-lines" aria-hidden="true"/><span>Fiche match</span></Link>{!scored&&route&&<a href={route} target="_blank" rel="noreferrer" aria-label="Itinéraire"><i className="fa-solid fa-location-dot" aria-hidden="true"/> Itinéraire</a>}</div></div>
 <div className="ah-match-card-game"><div className="ah-compact-score"><div><Crest url={m.home_logo} name={m.home_name}/><span>{m.home_name}</span></div><div><b>{scored?`${m.home_score} – ${m.away_score}`:'VS'}</b>{m.half_time_home_score!=null&&m.half_time_away_score!=null&&<small>MT {m.half_time_home_score} – {m.half_time_away_score}</small>}</div><div><Crest url={m.away_logo} name={m.away_name}/><span>{m.away_name}</span></div></div>{outcome&&<span className="ah-match-outcome" data-outcome={outcome}>{outcome}</span>}{m.match_status&&<small>{m.match_status}</small>}</div>
 </article>})}</div>}
