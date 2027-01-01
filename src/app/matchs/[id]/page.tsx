import {SponsorBand} from '@/components/partners/SponsorBand';
import {findMatch,queryString,teamHref} from '@/lib/teamLinks';
import {MediaLink,MediaReport} from '@/components/site/MatchMedia';
import {MatchPhotos} from '@/components/site/MatchPhotos';
import {matchHref,matchReturn} from '@/lib/navigationContext';
import type {SiteMatch} from '@/lib/site';
import BeforeMatch from '@/components/site/BeforeMatch';
import '@/components/site/season.css';
import {Suspense} from 'react';
import {notFound,redirect} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type {Metadata} from 'next';
import {getSite,dateLabel,getTravel} from '@/lib/site';
import {Container} from '@/components/ui/Container';
import {Crest,MatchFacts,competitionLabel} from '@/components/site/FederalSport';

export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const {id}=await params;const m=findMatch((await getSite('sport')).matches,id);return m?{title:`${m.home_name} – ${m.away_name}`,alternates:{canonical:matchHref(m.slug||m.id)}}:{title:'Rencontre'};}
async function DeferredFacts({match}:{match:SiteMatch}){const id=match.id;return <MatchFacts match={match} travel={await getTravel(id)}/>;}
export default async function MatchPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{retour?:string;[key:string]:string|string[]|undefined}>}){
  const key=(await params).id,query=await searchParams;const data=await getSite('sport');const m=findMatch(data.matches,key);if(!m)notFound();
  if(key!==(m.slug||m.id))redirect(matchHref(m.slug||m.id)+queryString(query));
  const team=data.teams.find(t=>t.id===m.team_id);
  const scored=m.home_score!=null&&m.away_score!=null;
  const back=matchReturn(query.retour,m.team_id,scored,team?.name,team?.slug);
  return <main id="main-content" className="ah-match-page ah-match-detail-page"><Container className="py-6 sm:py-10 space-y-5">
    <nav className="ah-match-breadcrumb" aria-label="Navigation de la rencontre"><Link href={back.href}><i className="fa-solid fa-arrow-left" aria-hidden="true"/> Retour · {back.label}</Link>{team&&<Link className="ah-match-team-link" href={teamHref(team)}><i className="fa-solid fa-shield-halved" aria-hidden="true"/> {team.name} <i className="fa-solid fa-chevron-right" aria-hidden="true"/></Link>}</nav>
    <article className="ah-match-score clip-corner" aria-labelledby="match-heading">
      <h1 id="match-heading" className="sr-only">{m.home_name} – {m.away_name}</h1>
      <p className="ah-match-date"><i className="fa-regular fa-calendar" aria-hidden="true"/> {dateLabel(m.match_date)} <span aria-hidden="true">·</span> {m.match_time?.slice(0,5)||'Horaire à confirmer'}</p>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 sm:gap-5 items-center my-5 sm:my-7">
        <div><Crest url={m.home_logo} name={m.home_name}/><h2 className="font-display text-lg sm:text-4xl break-words leading-tight">{m.home_name}</h2></div>
        <div><span className="ah-match-score-caption">{scored?'Score final':'Rencontre'}</span><b className="block font-display text-4xl sm:text-7xl text-club-yellow whitespace-nowrap">{scored?`${m.home_score} – ${m.away_score}`:'VS'}</b>{m.half_time_home_score!=null&&m.half_time_away_score!=null&&<p className="text-xs sm:text-base whitespace-nowrap">MT : {m.half_time_home_score} – {m.half_time_away_score}</p>}</div>
        <div><Crest url={m.away_logo} name={m.away_name}/><h2 className="font-display text-lg sm:text-4xl break-words leading-tight">{m.away_name}</h2></div>
      </div>
      <p className="ah-match-competition">{[m.match_status,competitionLabel(m.competition_name),m.pool_name,m.round_name].filter(Boolean).join(' · ')}</p>
      <MediaLink match={m} text/>
    </article>
    <div className="ah-match-utility">
      {!scored&&!/annul/i.test(m.match_status||'')&&<div className="ah-options"><a href={'/agenda/'+encodeURIComponent(m.team_id)+'?match='+encodeURIComponent(m.id)}><i className="fa-regular fa-calendar-plus" aria-hidden="true"/> Ajouter ce match à mon agenda (.ics)</a></div>}
      <div className="ah-match-meal-wrap"><Link className="ah-match-meal-link" href="/partenaires?vue=carte&secteur=Restauration#carte-partenaires"><Image src="/images/mascotte-petite-faim.webp" alt="" width={100} height={100} className="ah-match-meal-mascot" unoptimized/><span>Une petite faim avant ou après le match ?</span><i className="fa-solid fa-chevron-right" aria-hidden="true"/></Link></div>
    </div>
    <Suspense fallback={<p className="ah-match-note ah-match-facts-loading" role="status">Chargement des informations de la rencontre…</p>}><DeferredFacts match={m}/></Suspense>
    {!scored&&<Suspense fallback={null}><BeforeMatch match={m} groups={data.standings}/></Suspense>}
    <MatchPhotos matchId={m.id}/>
    {scored&&<MediaReport match={m}/>}
    <Suspense fallback={null}><SponsorBand teamId={m.team_id}/></Suspense>
  </Container></main>;
}
