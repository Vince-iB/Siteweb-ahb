"use client";
import {Hero} from '@/components/home/Hero';
import {useVisualPage} from './VisualPage';
import {normalizeLayout} from '@/lib/visualPageModel';
import type {SiteSettings,SiteBanner} from '@/lib/site';
export function HomeVisualHero({settings,banners,teamCount,coachCount,wins,goals}:{settings:SiteSettings;banners:SiteBanner[];teamCount:number;coachCount?:number;wins?:number;goals?:number}){
 const page=useVisualPage(),layout=normalizeLayout(page?.layout,'accueil');
 return <Hero settings={{...settings,title:layout.heroTitle||settings.title,heroImage:page?.cover_url||settings.heroImage,heroMobileImage:page?.mobile_cover_url||settings.heroMobileImage,publicIntro:page?.intro||settings.publicIntro}} banners={(settings.heroOverride??layout.homeOverride)?[]:banners} teamCount={teamCount} coachCount={coachCount} wins={wins} goals={goals} coverPosition={page?.cover_position}/>;
}
