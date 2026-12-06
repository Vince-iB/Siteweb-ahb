import {teamSummary} from '@/lib/teamOverview';
import {CoachInterview} from '@/components/site/CoachInterview';
import {VisualPage} from '@/components/site/VisualPage';
import type { Metadata } from "next";
import {HomeVisualHero} from "@/components/site/HomeVisualHero";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { FlagshipTeams } from "@/components/home/FlagshipTeams";
import { NewsSection } from "@/components/home/NewsSection";
import { NextMatchTeaser } from "@/components/home/NextMatchTeaser";
import { PartnersSection } from "@/components/home/PartnersSection";
import { CtaBanner } from "@/components/home/CtaBanner";

const defaultMetadata: Metadata = {
  title: "Avignon Handball — Club de handball à Avignon",
  description:
    "Le site officiel de l'Avignon Handball : équipes seniors (Nationale 3, Excellence Région), Ah'Kademie, loisirs, actualités et vie du club depuis 1966.",
  alternates: { canonical: "/" },
};

import {getSite,newsItems,partnerItems,teamItems,pageOf} from "@/lib/site";
export async function generateMetadata():Promise<Metadata>{const p=pageOf(await getSite(),"accueil");return {...defaultMetadata,title:p?.seo_title||defaultMetadata.title,description:p?.seo_description||defaultMetadata.description};}
export default async function Home() {
  const data=await getSite();const page=pageOf(data,"accueil");const totals=teamSummary(data.matches);
  return (
    <VisualPage slug="accueil" page={page} hero={<HomeVisualHero settings={data.settings} banners={data.banners} teamCount={data.teams.length} coachCount={data.coach_count} wins={data.calendarComplete?totals.wins:undefined} goals={data.calendarComplete?totals.goalsFor:undefined}/>} slots={{'native-1':(<CategoriesGrid settings={data.settings} />),
'native-2':(<><NewsSection latestNews={newsItems(data).slice(0,3)} />{data.quotes.length>0&&<section className="max-w-6xl mx-auto px-6 pb-12"><h2 className="font-display text-4xl mb-5">PAROLES DES COACHS</h2><div className="grid gap-4 md:grid-cols-3">{data.quotes.slice(0,3).map(q=><CoachInterview key={q.id} quote={q} team={data.teams.find(t=>t.id===q.team_id)}/>)}</div><a className="ah-action mt-4" href="/paroles-coachs">Toutes les paroles des coachs</a></section>}</>),
'native-3':(<NextMatchTeaser matches={data.matches} teams={data.teams} />),
'native-4':(<FlagshipTeams seniorsTeams={teamItems(data.teams)} />),
'native-5':(<PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />),
'native-6':(<CtaBanner />)}}/>
  );
}
