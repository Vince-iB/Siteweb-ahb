import type {Metadata} from 'next';
import {getSite,pageOf,today} from '@/lib/site';
import {clubHistory} from '@/data/club';
import {normalizeLayout} from '@/lib/visualPageModel';
import {plainRichText} from '@/lib/richDescription';
import {seasonVoyage,position} from '@/lib/voyage.js';
import {STOPS} from '@/data/voyage.js';
import {getMatchPlaces} from '@/lib/matchPlaces';
import {getTaniere} from '@/lib/taniereData';
import {Container} from '@/components/ui/Container';
import {Taniere} from '@/components/site/Taniere';
export const metadata:Metadata={title:'La Tanière, notre histoire en photos',description:'La frise du club, année après année. Retrouvez les photos et les souvenirs partagés par la meute, et ajoutez les vôtres.',alternates:{canonical:'/taniere'}};
type Row={year:string;text:string};
export default async function TanierePage(){
 const [data,places,{open,photos}]=await Promise.all([getSite('sport'),getMatchPlaces(),getTaniere()]);
 // Mêmes repères que la page Projet club : aucune double saisie.
 const native=normalizeLayout(pageOf(data,'projet-club')?.layout,'projet-club').nativeContent as {historyMilestones?:Row[]};
 const milestones=(native?.historyMilestones??data.settings.historyMilestones??clubHistory).map(m=>({year:m.year,text:plainRichText(m.text)}));
 // Dernière ville atteinte par le Grand Voyage cette saison.
 const cards:{year:number;city:string}[]=[];
 if(data.calendarComplete&&places){
  const v=seasonVoyage(data,places,today()),stop=STOPS[position(v.total).i],week=v.weeks.find((w:{total:number})=>w.total>=stop.km);
  if(stop.km>0&&week)cards.push({year:Number(week.sat.slice(0,4)),city:stop.name});
 }
 return <main id="main-content" className="ah-match-page"><Container className="py-6 sm:py-10"><Taniere milestones={milestones} photos={photos} cards={cards} open={open} now={Number(today().slice(0,4))}/></Container></main>;
}
