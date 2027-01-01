import type {Metadata} from 'next';
import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {ClearBand} from '@/components/ui/ClearBand';
import {PageAnchors} from '@/components/site/PageAnchors';
import {PartnerLogo} from '@/components/partners/PartnerLogo';
import {SelectionTree} from '@/components/comite/SelectionTree';
import {SelectionRing} from '@/components/comite/SelectionRing';
import {getTaniere,getTanierePage} from '@/lib/taniereData';
import {getSite,partnerItems,today} from '@/lib/site';
import {initials} from '@/lib/taniereHistoire.js';
import {generations,lastBorn,ringPhotos,selectionContent} from '@/lib/comite.js';
import './comite.css';
// Des enfants peuvent apparaître : la page se trouve sur Google, pas les images.
export const metadata:Metadata={title:'Comité Vaucluse de handball, faire briller le Vaucluse',description:'Le comité Vaucluse fait vivre le handball dans tout le département et accompagne ses jeunes. Retrouvez, génération par génération, les joueuses et joueurs d’Avignon passés par la sélection.',alternates:{canonical:'/comite-vaucluse'},robots:{index:true,follow:true,noimageindex:true}};
const steps=[
 ['1re saison','11-12 ans','On les repère','Au fil de la saison, les clubs proposent des jeunes et le comité les réunit pour les voir jouer. Un premier groupe se forme ainsi, ensemble. Le jeu compte, l’envie et l’attitude aussi.'],
 ['2e saison','12-13 ans','On les fait grandir','Le groupe se retrouve le dimanche matin, dans les gymnases du département. Pas retenu une année ? On peut être revu la suivante.'],
 ['3e saison','13-14 ans','Ils portent le maillot','La sélection du Vaucluse défie les autres départements aux Intercomités, le grand tournoi des jeunes.'],
];
const actions=[
 ['Des tournois toute l’année','Plateaux des U9, tournoi d’automne des U11, Intercomités, beach handball. En juin 2025, les premiers Trophées Handball du Vaucluse se sont joués chez nous, à Gimard.'],
 ['Des stages pendant les vacances','Chaque été, le stage Handball & Vacances réunit les jeunes du département. En 2025, il affichait complet.'],
 ['Le handball au lycée','Le comité est engagé dans la section handball du lycée Ismaël Dauphin, à Cavaillon. Des entraîneurs de plusieurs clubs viennent y passer des journées avec les élèves. À Avignon, le lycée Aubanel a aussi sa section, pour les filles.'],
 ['Les tout-petits aussi','Kermesses BabyHand et Premiers Pas : le comité va chercher les enfants dès leurs premiers ballons.'],
];
const links=[['Site internet','https://handball-vaucluse.com/'],['Facebook','https://www.facebook.com/handballvaucluse/'],['Instagram','https://www.instagram.com/comitehandball84']];
export default async function ComitePage(){
 const [data,{open,photos},page]=await Promise.all([getSite('partners'),getTaniere(),getTanierePage()]);
 const [year,month]=today().split('-').map(Number),last=lastBorn(year,month),content=selectionContent(page.selection),rows=generations(content,last),ring=ringPhotos(photos,content);
 const logo=partnerItems(data).find(p=>/comit[ée].*vaucluse/i.test(p.name)),guide=content.guide;
 return <main id="main-content" className="ah-premium ah-comite">
  <SelectionRing {...ring}>
   <p className="ah-ring-eyebrow">Comité Vaucluse de handball</p>
   <h1>Faire briller <span>le Vaucluse</span></h1>
   <p>Le comité fait vivre le handball dans tout le département, des premiers ballons jusqu’à la sélection.</p>
   <a href="#arbre" className="ah-ring-go">Voir les générations</a>
  </SelectionRing>
  <PageAnchors anchors={[{id:'principe',label:'La sélection'},{id:'arbre',label:'L’arbre des générations'},{id:'aider',label:'Vous y étiez ?'},{id:'comite',label:'Le comité'}]}/>
  <Container className="ah-premium-body"><section id="principe" className="ah-steps"><h2>Trois saisons pour devenir <span>une équipe</span></h2>
   <ol>{steps.map(([when,age,title,text],i)=><li key={when}><b aria-hidden="true">{i+1}</b><p>{when}, {age}</p><h3>{title}</h3><p>{text}</p></li>)}</ol>
   <div className="ah-steps-rule"><h3>Et si l’on est né un peu avant, ou un peu après ?</h3><p>Les règles bougent d’une année à l’autre. Un jeune de la génération suivante peut être surclassé. Et en ce moment, l’équipe peut garder deux joueurs de la génération précédente, s’ils sont nés en fin d’année.</p></div></section></Container>
  <SelectionTree rows={rows} last={last} open={open&&page.open}/>
  <ClearBand id="comite" className="ah-comite-club">
   {guide&&<figure className="ah-guide"><span data-photo={!!guide.photo||undefined}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {guide.photo?<img src={guide.photo} alt="" loading="lazy"/>:<b aria-hidden="true">{initials(guide.name)}</b>}</span>
    <figcaption><h2>{guide.name}</h2><p>{guide.role}</p>{guide.text&&<p>{guide.text}</p>}</figcaption></figure>}
   <div className="ah-comite-head"><h2>Le comité, c’est aussi…</h2>{logo&&<PartnerLogo partner={logo}/>}</div>
   <div className="ah-comite-actions">{actions.map(([t,x])=><article key={t}><h3>{t}</h3><p>{x}</p></article>)}</div>
   <h3 className="ah-comite-follow">Suivre le comité</h3><p className="ah-comite-links">{links.map(([label,href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</p>
   <p className="ah-comite-note"><Link href="/contact">Une erreur, un nom ou une photo à retirer ? Écrivez au club</Link></p>
  </ClearBand></main>;
}
