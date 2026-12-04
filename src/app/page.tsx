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
  const data=await getSite();const page=pageOf(data,"accueil");
  return (
    <VisualPage slug="accueil" page={page} hero={<HomeVisualHero settings={data.settings} banners={data.banners} teamCount={data.teams.length}/>} slots={{'native-1':(<CategoriesGrid settings={data.settings} />),
'native-2':(<><NewsSection latestNews={newsItems(data).slice(0,3)} />{data.quotes.length>0&&<section className="max-w-6xl mx-auto px-6 pb-12"><h2 className="font-display text-4xl mb-5">PAROLES DES COACHS</h2><div className="grid gap-4 md:grid-cols-3">{data.quotes.slice(0,3).map(q=><blockquote key={q.id} className="border-l-4 border-club-yellow p-4"><b>{data.teams.find(t=>t.id===q.team_id)?.name}</b><p className="line-clamp-4 whitespace-pre-wrap">{q.text}</p></blockquote>)}</div><a className="text-club-gold underline" href="/paroles-coachs">Toutes les paroles des coachs →</a></section>}</>),
'native-3':(<NextMatchTeaser matches={data.matches} />),
'native-4':(<FlagshipTeams seniorsTeams={teamItems(data.teams)} />),
'native-5':(<PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />),
'native-6':(<CtaBanner />)}}/>
  );
}
