
import Link from 'next/link';
import {getHorde,hordeUrl} from '@/lib/horde';
import {HomePulse} from '@/components/home/HomePulse';
import {HomeEvents} from '@/components/home/HomeEvents';
import {getStageContent} from '@/lib/stageContent';
import {parisDay,parisClock,homePulse} from '@/lib/homePulse';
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

import {getSite,newsItems,partnerItems,teamItems,pageOf,listMatch} from "@/lib/site";
export async function generateMetadata():Promise<Metadata>{const p=pageOf(await getSite('home'),"accueil");return {...defaultMetadata,title:p?.seo_title||defaultMetadata.title,description:p?.seo_description||defaultMetadata.description};}
export default async function Home() {
  const [data,events,horde]=await Promise.all([getSite('home'),getStageContent(),getHorde()]);const now=new Date();const day=parisDay(now);const page=pageOf(data,"accueil");const totals=teamSummary(data.matches);const pulse=homePulse(data.matches,day,parisClock(now));const homeMatches=data.matches.filter(m=>m.match_date&&(m.match_date>=pulse.resultFrom||pulse.results.some(r=>r.id===m.id))).map(listMatch);
  const stageBanners=events.stages.filter(s=>s.show_in_carousel&&s.ends_on>=day&&s.cover_url).map(s=>({id:'stage-'+s.id,title:s.title,subtitle:s.intro||'Découvrez le stage',image_url:s.cover_url,link_url:'/stages-performance/'+encodeURIComponent(s.slug),button_label:s.registration_open?'S’inscrire':'Découvrir'}));
  return (
    <VisualPage slug="accueil" page={page} hero={<HomeVisualHero settings={data.settings} banners={[...stageBanners,...data.banners]} teamCount={data.teams.length} coachCount={data.coach_count} wins={data.calendarComplete?totals.wins:undefined} goals={data.calendarComplete?totals.goalsFor:undefined}/>} slots={{'native-1':(<CategoriesGrid settings={data.settings} />),
'native-2':(<NewsSection latestNews={newsItems(data)} quotes={data.quotes.filter(q=>!data.posts.some(p=>p.coach_ref===q.id))} teams={data.teams}/>),
'native-3':(<><HomePulse matches={homeMatches} teams={data.teams.map(({id,name,flagship})=>({id,name,flagship}))} day={day} clock={parisClock(now)} complete={!!data.calendarComplete}/></>),
'native-4':(<FlagshipTeams seniorsTeams={teamItems(data.teams)} />),
'native-5':(<PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />),
'native-6':(<>{data.labels?.length>0&&<Link href="/labels" className="ah-home-labels-link"><span><b>{data.labels.length} labels fédéraux</b><small>Notre engagement, une reconnaissance fédérale.</small></span><i className="fa-solid fa-arrow-right" aria-hidden="true"/></Link>}{horde.hero?.show_home&&<Link href="/supporters" className="horde-home-link"><span><b>{horde.hero.title}</b><small>{horde.hero.subtitle}</small></span>{hordeUrl(horde.hero.image_url)&&<img src={hordeUrl(horde.hero.image_url)} alt="" loading="lazy"/>}<span aria-hidden="true">→</span></Link>}<HomeEvents stages={events.stages} day={day}/><CtaBanner /></>)}}/>
  );
}
