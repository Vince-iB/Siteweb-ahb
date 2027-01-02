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
 ['Année N-2','100','Détection, formation',['Regroupements sur 2 secteurs','2 groupes de niveau par secteur, « Développement » et « Performance »','Inter Secteurs Territoriaux']],
 ['Année N-1','50','Détection, formation, sélection, approche de la compétition',['Regroupements de niveau « Développement » et « Performance »','Inter Secteurs Régionaux']],
 ['Année N','18 à 25','Formation, sélection, compétition',['Regroupements et stages','Détection pour l’échelon régional','Inter Comités Régionaux et Nationaux']],
] as const;
const criteria=[
 ['Critères techniques','Qualité de passe, tir, dribble, lecture du jeu.','M12 3a9 9 0 1 0 .1 0M3.500 9c5 0 8 4 7 11.500M20.500 9c-5 0-9 4-7 11.500M7 5c3 3 7 3 10 0'],
 ['Critères physiques','Coordination, motricité, vitesse, explosivité (en fonction de l’âge).','M13 2L5 14h6l-1 8 9-13h-6z'],
 ['Critères tactiques','Compréhension des consignes, capacité à s’adapter à une situation de jeu.','M4 5l5 5m0-5l-5 5M17 14a3 3 0 1 0 .1 0M8 19c0-5 8-3 9-11m-3 2l3-3 3 3'],
 ['Critères mentaux','Engagement, esprit d’équipe, concentration, capacité à écouter et progresser.','M9 21v-4H6v-4l-2-1 2-4a7 7 0 1 1 11 6v7M10 9h5M12.5 6.500v5'],
 ['Critères comportementaux','Respect, attitude face à l’effort, autonomie, plaisir de jouer.','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z'],
];
const links=[['Site internet','https://handball-vaucluse.com/'],['Facebook','https://www.facebook.com/handballvaucluse/'],['Instagram','https://www.instagram.com/comitehandball84']];
export default async function ComitePage(){
 const [{open,photos},page]=await Promise.all([getTaniere(),getTanierePage()]);
 const [year,month]=today().split('-').map(Number),last=lastBorn(year,month),content=selectionContent(page.selection),rows=generations(content,last),ring=ringPhotos(photos,content);
 return <main id="main-content" className="ah-premium ah-comite">
  <SelectionRing {...ring}>
   <p className="ah-ring-eyebrow">Comité Vaucluse de handball</p>
   <h1>Faire briller <span>le Vaucluse</span></h1>
   <p>Le comité fait vivre le handball dans tout le département, avec ses clubs et ses jeunes.</p>
   <a href="#arbre" className="ah-ring-go">Voir les générations</a>
  </SelectionRing>
  <PageAnchors anchors={[{id:'comite',label:'Le comité'},{id:'parcours',label:'Le parcours'},{id:'criteres',label:'La détection'},{id:'arbre',label:'L’arbre des générations'},{id:'aider',label:'Vous y étiez ?'}]}/>
  <ClearBand id="comite" className="ah-comite-club">
   {content.guides.map(g=><figure key={g.name} className="ah-guide"><span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {g.photo?<img src={g.photo} alt=""/>:<b aria-hidden="true">{initials(g.name)}</b>}</span>
    <figcaption><h2>{g.name}</h2>{g.role.map(r=><p key={r}>{r}</p>)}</figcaption></figure>)}
   <nav className="ah-comite-links" aria-label="Suivre le comité"><b>Suivre le comité</b>{links.map(([label,href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</nav>
  </ClearBand>
  <Container className="ah-premium-body"><section id="parcours" className="ah-path"><h2>Le parcours <span>de performance fédéral</span></h2><p>Le renouvellement des filières masculine et féminine vers le haut niveau.</p>
   <div className="ah-path-flow"><h3 className="ah-path-start">Détection départementale</h3>
    <ol>{path.map(([year,many,title,lines])=><li key={year}><p>{year}</p><b>{many} <small>joueurs(ses)</small></b><h3>{title}</h3><ul>{lines.map(l=><li key={l}>{l}</li>)}</ul></li>)}</ol>
    <div className="ah-path-end"><h3>Sélection régionale</h3><h3>Pôle espoir</h3></div></div>
   <p className="ah-path-note">L’année N est celle des Intercomités, vers 14 ans.</p></section>
  <section id="criteres" className="ah-look"><h2>Quels sont les critères <span>de détection ?</span></h2><p>La détection ne repose pas uniquement sur la performance immédiate. Elle s’appuie sur une observation globale du joueur.</p>
   <ul>{criteria.map(([title,text,d])=><li key={title}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d}/></svg><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
   <blockquote className="ah-look-end"><p>Les détections ne cherchent pas le joueur parfait, <strong>mais des profils prometteurs</strong> qui pourraient progresser dans un cadre plus exigeant.</p><footer>Détecter, accompagner, faire grandir !</footer></blockquote></section></Container>
  <SelectionTree rows={rows} last={last} open={open&&page.open}/>
 </main>;
}
