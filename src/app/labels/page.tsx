import type {Metadata} from 'next';
import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {getPublicLabels} from '@/lib/site';
import {safeImage,safeLink} from '@/lib/sitePresentation';
import './labels.css';
export const metadata:Metadata={title:'Nos labels',description:'Les labels fédéraux d’Avignon Handball et les engagements qu’ils reconnaissent.',alternates:{canonical:'/labels'}};
const federal='https://www.ffhandball.fr/vie-du-hand/sengager/se-developper/labels-clubs/';
export default async function LabelsPage(){
 const data=await getPublicLabels();
 const rows=data?.labels||[];
 const logo=safeImage(data?.logo,'/images/labels/club-label.png');
 return <main id="main-content" className="ah-labels-page">
 <Container className="ah-labels-wrap"><Link href="/projet-club" className="ah-labels-back">← Le club</Link>
 <header className="ah-labels-hero"><div className="ah-labels-hero-copy"><p className="ah-labels-eyebrow">AVIGNON HANDBALL · NOS LABELS</p><h1>Notre engagement,<br/>une reconnaissance fédérale.</h1><p>Ces labels de la Fédération française de handball distinguent nos actions dans la formation, l’accueil et la diversification des pratiques. Les activités ouvertes cette saison sont présentées dans la rubrique Équipes et activités.</p>{rows.length>0&&<div className="ah-labels-count"><strong>{rows.length}<span> / 10</span></strong><span>labels fédéraux obtenus</span></div>}</div><div className="ah-labels-seal"><img src={logo} alt="Club labellisé FFHandball"/></div></header>
 {!data?<p role="status" className="ah-labels-empty">Les labels sont temporairement indisponibles.</p>:rows.length===0?<p className="ah-labels-empty">Aucun label publié actuellement.</p>:<section aria-labelledby="labels-title" className="ah-labels-list"><h2 id="labels-title">Nos engagements reconnus</h2>{rows.map((row,i)=><article key={row.id} className={'ah-label-feature '+(i%2?'ah-label-feature--reverse':'')}><div className="ah-label-visual">{row.image_url&&<img src={safeImage(row.image_url)} alt={'Logo fédéral '+row.title}/>}</div><div className="ah-label-copy"><h3>{row.title}</h3>{row.short_description&&<p className="ah-label-subtitle">{row.short_description}</p>}{row.description?.split(/\n\s*\n/).filter(Boolean).map((p,j)=><p key={j} className="ah-label-description">{p}</p>)}</div></article>)}</section>}
 <section className="ah-labels-proof"><div><h2>Une reconnaissance officielle</h2><p>Découvrez le dispositif et les engagements reconnus par la FFHandball.</p></div><div className="ah-labels-links">{data?.certificate&&<a href={safeLink(data.certificate)} target="_blank" rel="noreferrer"><i className="fa-solid fa-file-pdf" aria-hidden="true"/> Consulter notre attestation</a>}<a href={federal} target="_blank" rel="noreferrer"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/> Les labels FFHandball</a></div></section>
 </Container></main>
}
