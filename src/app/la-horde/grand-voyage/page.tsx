import type {Metadata} from 'next';
import Link from 'next/link';
import {getSite,today} from '@/lib/site';
import {seasonVoyage} from '@/lib/voyage.js';
import {getMatchPlaces} from '@/lib/matchPlaces';
import {PageBanner} from '@/components/site/PageBanner';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {Container} from '@/components/ui/Container';
import {GrandVoyage,type VoyageData} from '@/components/site/GrandVoyage';
export const metadata:Metadata={title:'Le Grand Voyage de la Horde',description:'Tous les kilomètres de nos équipes mis bout à bout : suivez la meute d’Avignon à Sydney, d’une ville olympique du handball à l’autre.',alternates:{canonical:'/la-horde/grand-voyage'}};
export default async function GrandVoyagePage(){
 const [data,places]=await Promise.all([getSite('sport'),getMatchPlaces()]);
 // Sans calendrier ou sans lieux, le total serait faux : on préfère ne rien afficher.
 const voyage=data.calendarComplete&&places?seasonVoyage(data,places,today()) as VoyageData:null;
 return <main id="main-content" className="ah-match-page ah-premium"><PageBanner eyebrow="La Horde" title={<>Le Grand Voyage <span>de la Horde</span></>} intro="Tous nos kilomètres mis bout à bout, d’Avignon à Sydney." image="/images/slider5.jpg"/>{voyage?<GrandVoyage data={voyage}/>:<Container className="ah-premium-body">
  <p className="ah-voyage-back"><Link href="/la-horde">← Sur les traces de la Horde</Link></p>
  <IvoryCard><section className="ah-horde"><p role="status">Le calendrier est momentanément indisponible. La meute reprend la route dans quelques minutes.</p></section></IvoryCard>
 </Container>}</main>;
}
