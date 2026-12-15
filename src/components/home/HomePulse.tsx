import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {NativeText} from '@/components/site/VisualPage';
import {Crest} from '@/components/site/Crest';
import {homePulse} from '@/lib/homePulse';
import {teamSummary} from '@/lib/teamOverview';
import type {SiteMatch,SiteTeam} from '@/lib/site';

const shortDate=(date:string)=>new Intl.DateTimeFormat('fr-FR',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
function MatchRow({m,teams,result}:{m:SiteMatch;teams:SiteTeam[];result:boolean}){
 const team=teams.find(t=>t.id===m.team_id);
 const own=m.team_side==='home'?m.home_score:m.team_side==='away'?m.away_score:null;
 const other=m.team_side==='home'?m.away_score:m.team_side==='away'?m.home_score:null;
 const outcome=result&&own!=null&&other!=null?(own>other?'Victoire':own<other?'Défaite':'Nul'):'';
 return <Link href={'/matchs/'+encodeURIComponent(m.id)} className="block rounded-lg border border-white/15 bg-white/5 p-3 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-club-yellow">
  <div className="flex flex-wrap justify-between gap-1 text-xs font-semibold text-club-yellow"><span>{team?.name||m.competition_name||'Handball'}</span><span>{shortDate(m.match_date!)}{!result&&m.match_time?' · '+m.match_time.slice(0,5):''}</span></div>
  <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 mt-3 text-center">
   <div className="min-w-0"><Crest url={m.home_logo} name={m.home_name}/><span className="block text-xs sm:text-sm break-words leading-tight text-white">{m.home_name}</span></div>
   <div className="font-display text-xl sm:text-2xl whitespace-nowrap text-white">{result?m.home_score+' – '+m.away_score:'VS'}</div>
   <div className="min-w-0"><Crest url={m.away_logo} name={m.away_name}/><span className="block text-xs sm:text-sm break-words leading-tight text-white">{m.away_name}</span></div>
  </div>
  <p className="mt-2 text-xs text-club-text-muted">{result?(outcome||'Score publié'):[m.venue||m.city,m.match_time?'':'Horaire à confirmer'].filter(Boolean).join(' · ')||'Lieu à confirmer'}</p>
 </Link>;
}
export function HomePulse({matches,teams,day,complete}:{matches:SiteMatch[];teams:SiteTeam[];day:string;complete:boolean}){
 const pulse=homePulse(matches,day);
 const summary=teamSummary(pulse.results);
 const groups=pulse.focus==='results'?['results','upcoming'] as const:['upcoming','results'] as const;
 return <section className="py-12 sm:py-16 bg-club-blue/5"><Container><div className="stripes-dark clip-corner p-4 sm:p-8 text-white">
  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
   <div><p className="font-subtitle uppercase tracking-widest text-club-yellow text-sm">Le club au rythme des matchs</p><h2 className="font-display text-4xl sm:text-5xl uppercase"><NativeText field="matchTitle">AH’WEEK-END</NativeText></h2></div>
   <Link href="/matchs" className="ah-action">Tous les matchs</Link>
  </div>
  {!complete&&<p className="text-sm mb-4 text-club-yellow">Calendrier complet temporairement indisponible. Les rencontres ci-dessous correspondent aux données accessibles.</p>}
  {pulse.results.length>0&&summary.played>0&&<div className="flex flex-wrap gap-2 mb-6 text-sm" aria-label="Bilan des scores publiés sur les sept derniers jours">{[[summary.wins,'Victoires'],[summary.draws,'Nuls'],[summary.losses,'Défaites']].map(([n,label])=><span key={String(label)} className="rounded border border-white/20 px-3 py-2"><strong className="text-club-yellow mr-1">{n}</strong> {label}</span>)}</div>}
  <div className="grid lg:grid-cols-2 gap-6">{groups.map(group=>{
   const result=group==='results',list=result?pulse.results:pulse.upcoming;
   return <div key={group} className="min-w-0"><h3 className="font-display text-2xl uppercase text-white">{result?'Les derniers résultats':'Les prochaines rencontres'}</h3>
    <p className="text-xs text-club-text-muted mt-1 mb-3">{result?'Depuis '+shortDate(pulse.recentFrom):'Jusqu’au '+shortDate(pulse.upcomingTo)} · {list.length} {list.length===1?'rencontre':'rencontres'}</p>
    <div className="grid gap-2">{list.slice(0,3).map(m=><MatchRow key={m.id} m={m} teams={teams} result={result}/>)}</div>
    {!list.length&&<p className="rounded-lg border border-white/15 p-4 text-sm text-club-text-muted">{result?'Aucun score récent publié.':'Aucune rencontre datée publiée pour les sept prochains jours.'}</p>}
    <Link href={result?'/matchs?mode=resultats':'/matchs'} className="inline-block mt-3 font-semibold text-sm text-club-yellow hover:underline">{result?'Tous les résultats':'Calendrier complet'} →</Link>
   </div>;
  })}</div>
  {pulse.awaiting>0&&<p className="mt-4 text-xs text-club-text-muted">{pulse.awaiting} {pulse.awaiting===1?'rencontre récente sans score publié':'rencontres récentes sans score publié'}.</p>}
 </div></Container></section>;
}
