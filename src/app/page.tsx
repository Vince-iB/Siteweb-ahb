import Link from 'next/link';
import {HomePulse} from '@/components/home/HomePulse';
import {HomeEvents} from '@/components/home/HomeEvents';
import {getStageContent} from '@/lib/stageContent';
import {parisDay} from '@/lib/homePulse';
import {teamSummary} from '@/lib/teamOverview';
import {VisualPage} from '@/components/site/VisualPage';
import type { Metadata } from "next";
import {HomeVisualHero} from "@/components/site/HomeVisualHero";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { FlagshipTeams } from "@/components/home/FlagshipTeams";
import { NewsSection } from "@/components/home/NewsSection";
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
  const [data,events]=await Promise.all([getSite(),getStageContent()]);const day=parisDay();const page=pageOf(data,"accueil");const totals=teamSummary(data.matches);
  return (
    <VisualPage slug="accueil" page={page} hero={<HomeVisualHero settings={data.settings} banners={data.banners} teamCount={data.teams.length} coachCount={data.coach_count} wins={data.calendarComplete?totals.wins:undefined} goals={data.calendarComplete?totals.goalsFor:undefined}/>} slots={{'native-1':(<CategoriesGrid settings={data.settings} />),
'native-2':(<NewsSection latestNews={newsItems(data)} quotes={data.quotes.filter(q=>!data.posts.some(p=>p.coach_ref===q.id))} teams={data.teams}/>),
'native-3':(<><HomePulse matches={data.matches} teams={data.teams} day={day} complete={!!data.calendarComplete}/><section className="ah-horde-teaser"><div><h2>SUR LES TRACES DE LA HORDE</h2><p>Explorez les déplacements et suivez le clan sur la route.</p></div><Link href="/la-horde" className="ah-action">Découvrir la carte <i className="fa-solid fa-chevron-right" aria-hidden="true"/></Link></section></>),
'native-4':(<FlagshipTeams seniorsTeams={teamItems(data.teams)} />),
'native-5':(<PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />),
'native-6':(<><HomeEvents stages={events.stages} day={day}/><CtaBanner /></>)}}/>
  );
}
