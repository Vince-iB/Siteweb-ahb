import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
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

import {PageContent} from "@/components/site/PageContent";
import {getSite,newsItems,partnerItems,teamItems,pageOf} from "@/lib/site";
export async function generateMetadata():Promise<Metadata>{const p=pageOf(await getSite(),"accueil");return {...defaultMetadata,title:p?.seo_title||defaultMetadata.title,description:p?.seo_description||defaultMetadata.description};}
export default async function Home() {
  const data=await getSite();const page=pageOf(data,"accueil");
  return (
    <main id="main-content">
      <Hero settings={{...data.settings,heroImage:page?.cover_url||data.settings.heroImage,heroMobileImage:page?.mobile_cover_url||data.settings.heroMobileImage,publicIntro:page?.intro||data.settings.publicIntro}} banners={data.banners} teamCount={data.teams.length} coverPosition={page?.cover_position} />
      <PageContent page={page} bodyOnly/>
      <CategoriesGrid settings={data.settings} />
      <NewsSection latestNews={newsItems(data).slice(0,3)} />
      <NextMatchTeaser matches={data.matches} />
      <FlagshipTeams seniorsTeams={teamItems(data.teams)} />
      <PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />
      <CtaBanner />
    </main>
  );
}
