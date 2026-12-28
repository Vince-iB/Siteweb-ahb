import {getSite,pageOf,today} from '@/lib/site';
import {clubHistory} from '@/data/club';
import {normalizeLayout} from '@/lib/visualPageModel';
import {plainRichText} from '@/lib/richDescription';
import {getTaniere,getTanierePage} from '@/lib/taniereData';
import {allDates} from '@/lib/taniereHistoire.js';
import {Container} from '@/components/ui/Container';
import {Taniere} from '@/components/site/Taniere';
import {TaniereHistoire} from '@/components/site/TaniereHistoire';
type Row={year:string;text:string};
/** La frise. `first` : photo ouverte à l'arrivée, quand on suit un lien partagé. */
export async function Frise({first}:{first?:string}){
 const [data,{open,photos,events},page]=await Promise.all([getSite('sport'),getTaniere(),getTanierePage()]);
 // Les dates viennent de la Régie, comme celles de Projet club. Base indisponible : anciens repères du club.
 const native=normalizeLayout(pageOf(data,'projet-club')?.layout,'projet-club').nativeContent as {historyMilestones?:Row[]};
 const club=(native?.historyMilestones??data.settings.historyMilestones??clubHistory).map(m=>({year:m.year,text:plainRichText(m.text)}));
 const {dates,recits,videos,textes}=page.content,milestones=dates.length?allDates(dates):club,now=Number(today().slice(0,4));
 return <main id="main-content" className="ah-match-page"><Container className="py-6 sm:py-10"><Taniere milestones={milestones} photos={photos} events={events} open={open} now={now} first={first} intro={textes.intro} recits={textes.recits.show?recits:[]} videos={videos}/>{page.ready&&<TaniereHistoire {...page} now={now}/>}</Container></main>;
}
