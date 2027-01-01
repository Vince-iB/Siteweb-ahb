
import {getHorde} from '@/lib/horde';
import {HomePulse} from '@/components/home/HomePulse';
import {HomeHorde} from '@/components/home/HomeHorde';
import {HomeGallery} from '@/components/gallery/HomeGallery';
import {pickedPhotos} from '@/lib/photoDisplay';
import {clubAlbums,dailyPhotos,teamAlbums} from '@/lib/teamAlbums';
import {HomeEvents} from '@/components/home/HomeEvents';
import {getHomeStages} from '@/lib/stageContent';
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
    "Le site officiel de l'Avignon Handball : équipes seniors (Nationale 3, Excellence Région), AH'KADÉMIE, loisirs, actualités et vie du club depuis 1971.",
  alternates: { canonical: "/" },
};

import {getClubAlbums,getPhotoDisplay,getSite,newsItems,partnerItems,teamItems,pageOf,listMatch} from "@/lib/site";
export async function generateMetadata():Promise<Metadata>{const p=pageOf(await getSite('home'),"accueil");return {...defaultMetadata,title:p?.seo_title||defaultMetadata.title,description:p?.seo_description||defaultMetadata.description};}
// Bannière d'exemple, branche d'essai seulement : ne pas fusionner.
const ESSAI={id:'essai-relief',title:'Bonne année 2027',subtitle:'Toute la meute vous souhaite une très belle année de handball.',button_label:'Nos matchs',link_url:'/matchs',image_url:'https://regie-assets.avignonhandball.fr/files/9d/9d7301a6244ab4966c68eb2ae4cea527fe85ec94e35aa937cbe437667cd7ec7e/web.webp',overlay:40,duration:12,relief:[{url:'/images/essai-parents.webp',x:66,y:2,size:88,px:30,py:2,psize:88},{url:'/images/essai-enfants.webp',x:84,y:0,size:58,px:76,py:0,psize:58}]};
export default async function Home() {
  const [data,stages,horde,free,display]=await Promise.all([getSite('home'),getHomeStages(),getHorde(),getClubAlbums(),getPhotoDisplay()]);const albums=[...clubAlbums(free),...teamAlbums(data.teams)],picked=pickedPhotos(albums,display.picks);const now=new Date();const day=parisDay(now);const page=pageOf(data,"accueil");const totals=teamSummary(data.matches);const pulse=homePulse(data.matches,day,parisClock(now));const homeMatches=data.matches.filter(m=>m.match_date&&(m.match_date>=pulse.resultFrom||pulse.results.some(r=>r.id===m.id))).map(listMatch);
  const stageBanners=stages.filter(s=>s.show_in_carousel&&s.ends_on>=day&&s.cover_url).map(s=>({id:'stage-'+s.id,title:s.title,subtitle:s.intro||'Découvrez le stage',image_url:s.cover_url,link_url:'/stages-performance/'+encodeURIComponent(s.slug),button_label:s.registration_open?'S’inscrire':'Découvrir'}));
  return (
    <VisualPage slug="accueil" page={page} hero={<HomeVisualHero settings={data.settings} banners={[ESSAI,...stageBanners,...data.banners]} teamCount={data.teams.length} coachCount={data.coach_count} wins={data.calendarComplete?totals.wins:undefined} goals={data.calendarComplete?totals.goalsFor:undefined}/>} slots={{'native-1':(<CategoriesGrid settings={data.settings} />),
'native-2':(<NewsSection latestNews={newsItems(data)} quotes={data.quotes.filter(q=>!data.posts.some(p=>p.coach_ref===q.id))} teams={data.teams}/>),
'native-3':(<><HomePulse matches={homeMatches} teams={data.teams.map(({id,name,flagship})=>({id,name,flagship}))} day={day} clock={parisClock(now)} complete={!!data.calendarComplete}/></>),
'native-4':(<><FlagshipTeams seniorsTeams={teamItems(data.teams)} /><HomeGallery photos={picked.length>2?picked:dailyPhotos(albums,day,display.count)}/></>),
'native-5':(<PartnersSection partners={partnerItems(data)} seconds={data.settings.partnerSeconds} />),
'native-6':(<><HomeEvents stages={stages} day={day}/>{horde.hero?.show_home&&<HomeHorde title={horde.hero.title} subtitle={horde.hero.subtitle}/>}<div className="ah-home-seam" aria-hidden="true"/><CtaBanner /></>)}}/>
  );
}
