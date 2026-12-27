import type {Metadata} from 'next';
import {Suspense} from 'react';
import {getSite} from '@/lib/site';
import {Container} from '@/components/ui/Container';
import ClubMap from '@/components/site/ClubMap';
import {VoyageBanner} from '@/components/site/VoyageBanner';
export const metadata:Metadata={title:'Sur les traces de la Horde',alternates:{canonical:'/la-horde'}};
export default async function HordePage(){const data=await getSite('sport');return <main id="main-content" className="ah-match-page"><Container className="py-6 sm:py-10"><VoyageBanner/><Suspense fallback={<p role="status">Chargement de la carte des déplacements…</p>}><ClubMap data={data} mode="home"/></Suspense></Container></main>}