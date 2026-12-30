import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {activeStages} from '@/lib/homePulse';
import {datesPending} from '@/lib/stageModel';
import type {Stage} from '@/lib/stageContent';

const dateLabel=(date:string)=>new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
export function HomeEvents({stages,day}:{stages:Stage[];day:string}){
 const items=activeStages(stages,day);
 if(!items.length)return null;
 return <section className="ah-home-events py-10 sm:py-14 bg-club-blue/5"><Container>
  <div className="flex flex-wrap justify-between items-end gap-3"><div><p className="font-subtitle text-sm uppercase tracking-widest text-ink">À ne pas manquer</p><h2 className="font-display text-4xl sm:text-5xl uppercase">Les stages du clan</h2></div><Link href="/stages-performance" className="font-semibold hover:underline">Tous les stages →</Link></div>
  <div className="mt-6 grid gap-4 md:grid-cols-3">{items.map(s=><Link key={s.id} href={'/stages-performance/'+encodeURIComponent(s.slug)} className="ah-home-event-card block rounded-lg border border-club-blue/20 p-5 hover:border-club-gold transition-colors">
   <p className="font-subtitle text-sm font-bold">{datesPending(s)?'Dates à venir':<>{dateLabel(s.starts_on)} – {dateLabel(s.ends_on)}</>}</p><h3 className="font-display text-2xl uppercase mt-2">{s.title}</h3>{s.facility&&<p className="text-sm mt-1">{s.facility}</p>}<span className="inline-block font-semibold text-sm mt-3">{s.registration_open?'Inscriptions ouvertes':!datesPending(s)&&s.starts_on<=day?'Stage en cours':'Découvrir le stage'} →</span>
  </Link>)}</div>
 </Container></section>;
}
