import {getSite,pageOf,today} from '@/lib/site';
import {clubHistory} from '@/data/club';
import {normalizeLayout} from '@/lib/visualPageModel';
import {plainRichText} from '@/lib/richDescription';
import {getTaniere,getTanierePage} from '@/lib/taniereData';
import {allDates} from '@/lib/taniereHistoire.js';
import {Container} from '@/components/ui/Container';
import {PageBanner} from '@/components/site/PageBanner';
import {IvoryCard} from '@/components/ui/IvoryCard';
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
 const anchors=[{id:'annees',label:'L’arbre des années'},...(!page.ready?[]:[
  ...(textes.recits.show&&recits.length?[{id:'histoires',label:textes.recits.title}]:[]),
  ...(textes.enigmes.show&&page.content.enigmes.length?[{id:'avis-de-recherche',label:textes.enigmes.title}]:[]),
  ...(textes.jeu.show&&page.content.questions.length?[{id:'devinez',label:textes.jeu.title}]:[]),
  ...(textes.mur.show&&(page.open||page.wall.length)?[{id:'mur-des-anciens',label:textes.mur.title}]:[])])];
 return <main id="main-content" className="ah-match-page ah-premium"><PageBanner eyebrow="La mémoire du club" title={<>La <span>Tanière</span></>} intro={textes.intro} image="/images/slider4.jpg" anchors={anchors}
  /* eslint-disable-next-line @next/next/no-img-element */
  aside={<img className="ah-banner-mascot" src="/images/staff-avatars/h1.webp" alt="" width={150} height={150}/>}/>
  <Container className="ah-premium-body ah-premium-stack"><IvoryCard id="annees"><Taniere milestones={milestones} photos={photos} events={events} open={open} now={now} first={first} recits={textes.recits.show?recits:[]} videos={videos}/></IvoryCard>{page.ready&&<IvoryCard><TaniereHistoire {...page} now={now}/></IvoryCard>}</Container></main>;
}
