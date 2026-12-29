import {IvoryCard} from '@/components/ui/IvoryCard';
import {teamHref} from '@/lib/teamLinks';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getSite} from '@/lib/site';
import {CoachInterview} from '@/components/site/CoachInterview';
export default async function CoachPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const d=await getSite();const q=d.quotes.find(x=>x.id===id);if(!q)notFound();const team=d.teams.find(t=>t.id===q.team_id);return <main id="main-content" className="ah-premium"><div className="ah-premium-body max-w-4xl mx-auto px-4"><IvoryCard><div className="flex flex-wrap gap-5 mb-6"><Link className="underline" href="/paroles-coachs">← Toutes les paroles</Link>{team&&<Link className="underline" href={teamHref(team)}>Fiche équipe</Link>}</div><CoachInterview quote={q} team={team} full/></IvoryCard></div></main>}
