import type {Metadata} from 'next';
import {getSite,pageOf,today} from '@/lib/site';
import {clubHistory} from '@/data/club';
import {normalizeLayout} from '@/lib/visualPageModel';
import {plainRichText} from '@/lib/richDescription';
import {getTaniere} from '@/lib/taniereData';
import {Container} from '@/components/ui/Container';
import {Taniere} from '@/components/site/Taniere';
export const metadata:Metadata={title:'La Tanière, notre histoire en photos',description:'La frise du club, année après année. Retrouvez les photos et les souvenirs partagés par la meute, et ajoutez les vôtres.',alternates:{canonical:'/taniere'}};
type Row={year:string;text:string};
export default async function TanierePage(){
 const [data,{open,photos,events}]=await Promise.all([getSite('sport'),getTaniere()]);
 // Mêmes repères que la page Projet club : aucune double saisie.
 const native=normalizeLayout(pageOf(data,'projet-club')?.layout,'projet-club').nativeContent as {historyMilestones?:Row[]};
 const milestones=(native?.historyMilestones??data.settings.historyMilestones??clubHistory).map(m=>({year:m.year,text:plainRichText(m.text)}));
 return <main id="main-content" className="ah-match-page"><Container className="py-6 sm:py-10"><Taniere milestones={milestones} photos={photos} events={events} open={open} now={Number(today().slice(0,4))}/></Container></main>;
}
