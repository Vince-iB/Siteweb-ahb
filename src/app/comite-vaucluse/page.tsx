import type {Metadata} from 'next';
import {Container} from '@/components/ui/Container';
import {ClearBand} from '@/components/ui/ClearBand';
import {PageAnchors} from '@/components/site/PageAnchors';
import {SelectionTree} from '@/components/comite/SelectionTree';
import {SelectionRing} from '@/components/comite/SelectionRing';
import {getTaniere,getTanierePage} from '@/lib/taniereData';
import {today} from '@/lib/site';
import {initials} from '@/lib/taniereHistoire.js';
import {generations,lastBorn,ringPhotos,selectionContent} from '@/lib/comite.js';
import './comite.css';
// Des enfants peuvent apparaître : la page se trouve sur Google, pas les images.
export const metadata:Metadata={title:'Comité Vaucluse de handball, faire briller le Vaucluse',description:'Le comité Vaucluse fait vivre le handball dans tout le département et accompagne ses jeunes. Retrouvez, génération par génération, les joueuses et joueurs d’Avignon passés par la sélection.',alternates:{canonical:'/comite-vaucluse'},robots:{index:true,follow:true,noimageindex:true}};
// Textes tirés des deux affiches du comité : « Le parcours de performance fédéral » et « Quels sont les critères de détection ? ».
const path=[
 ['Deux ans avant','100 jeunes','Détection et formation','Des regroupements sur deux secteurs, avec deux groupes de niveau dans chacun : « Développement » et « Performance ». Puis les Intersecteurs territoriaux.'],
 ['Un an avant','50 jeunes','On approche de la compétition','Des regroupements par niveau, « Développement » et « Performance ». Puis les Intersecteurs régionaux.'],
 ['L’année des Intercomités','18 à 25 jeunes','La sélection du Vaucluse','Des regroupements, des stages, puis les Intercomités régionaux et nationaux. C’est aussi le moment de la détection pour la région.'],
];
const criteria=[
 ['Technique','La passe, le tir, le dribble, la lecture du jeu.','M12 3a9 9 0 1 0 .1 0M3.500 9c5 0 8 4 7 11.500M20.500 9c-5 0-9 4-7 11.500M7 5c3 3 7 3 10 0'],
 ['Physique','La coordination, la motricité, la vitesse, l’explosivité, en fonction de l’âge.','M13 2L5 14h6l-1 8 9-13h-6z'],
 ['Tactique','Comprendre les consignes, s’adapter à une situation de jeu.','M4 5l5 5m0-5l-5 5M17 14a3 3 0 1 0 .1 0M8 19c0-5 8-3 9-11m-3 2l3-3 3 3'],
 ['Mental','L’engagement, l’esprit d’équipe, la concentration, savoir écouter et progresser.','M9 21v-4H6v-4l-2-1 2-4a7 7 0 1 1 11 6v7M10 9h5M12.5 6.500v5'],
 ['Comportement','Le respect, l’attitude face à l’effort, l’autonomie, le plaisir de jouer.','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z'],
];
const links=[['Site internet','https://handball-vaucluse.com/'],['Facebook','https://www.facebook.com/handballvaucluse/'],['Instagram','https://www.instagram.com/comitehandball84']];
export default async function ComitePage(){
 const [{open,photos},page]=await Promise.all([getTaniere(),getTanierePage()]);
 const [year,month]=today().split('-').map(Number),last=lastBorn(year,month),content=selectionContent(page.selection),rows=generations(content,last),ring=ringPhotos(photos,content);
 const guide=content.guide;
 return <main id="main-content" className="ah-premium ah-comite">
  <SelectionRing {...ring}>
   <p className="ah-ring-eyebrow">Comité Vaucluse de handball</p>
   <h1>Faire briller <span>le Vaucluse</span></h1>
   <p>Détecter, accompagner, faire grandir : le comité fait vivre le handball dans tout le département.</p>
   <a href="#arbre" className="ah-ring-go">Voir les générations</a>
  </SelectionRing>
  <PageAnchors anchors={[{id:'comite',label:'Le comité'},{id:'parcours',label:'Le parcours'},{id:'criteres',label:'La détection'},{id:'arbre',label:'L’arbre des générations'},{id:'aider',label:'Vous y étiez ?'}]}/>
  <ClearBand id="comite" className="ah-comite-club">
   {guide&&<figure className="ah-guide"><span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {guide.photo?<img src={guide.photo} alt=""/>:<b aria-hidden="true">{initials(guide.name)}</b>}</span>
    <figcaption><h2>{guide.name}</h2><p>{guide.role}</p>{guide.text&&<p>{guide.text}</p>}</figcaption></figure>}
   <nav className="ah-comite-links" aria-label="Suivre le comité"><b>Suivre le comité</b>{links.map(([label,href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</nav>
  </ClearBand>
  <Container className="ah-premium-body"><section id="parcours" className="ah-path"><h2>Le parcours <span>de performance</span></h2><p>C’est le parcours fédéral, le même pour les filles et les garçons. Il démarre par une détection dans le département.</p>
   <ol>{path.map(([when,many,title,text])=><li key={when}><p>{when}</p><b>{many}</b><h3>{title}</h3><p>{text}</p></li>)}<li className="ah-path-top"><p>Et ensuite</p><h3>Sélection régionale</h3><h3>Pôle espoir</h3></li></ol></section>
  <section id="criteres" className="ah-look"><h2>Que regarde-t-on <span>en détection ?</span></h2><p>Pas uniquement la performance du moment. Les éducateurs observent le jeune dans son ensemble.</p>
   <ul>{criteria.map(([title,text,d])=><li key={title}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d}/></svg><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
   <p className="ah-look-end">On ne cherche pas le joueur parfait, mais des jeunes qui peuvent progresser dans un cadre plus exigeant.</p></section></Container>
  <SelectionTree rows={rows} last={last} open={open&&page.open}/>
 </main>;
}
