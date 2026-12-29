import type {Metadata} from 'next';
import {Suspense} from 'react';
import {getSite} from '@/lib/site';
import {PageBanner} from '@/components/site/PageBanner';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {Container} from '@/components/ui/Container';
import ClubMap from '@/components/site/ClubMap';
import {VoyageBanner} from '@/components/site/VoyageBanner';
export const metadata:Metadata={title:'Sur les traces de la Horde',alternates:{canonical:'/la-horde'}};
export default async function HordePage(){const data=await getSite('sport');return <main id="main-content" className="ah-match-page ah-premium ah-horde-map-page"><PageBanner eyebrow="La Horde" title={<>Sur les traces <span>de la Horde</span></>} intro="Les déplacements, les résultats et les kilomètres de la meute, week-end après week-end." image="/images/slider5.jpg"/><Container className="ah-premium-body"><VoyageBanner/><IvoryCard><Suspense fallback={<p role="status">Chargement de la carte des déplacements…</p>}><ClubMap data={data} mode="home"/></Suspense></IvoryCard></Container></main>}