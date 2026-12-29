import type {Metadata} from 'next';
import {Container} from '@/components/ui/Container';
import {PageBanner} from '@/components/site/PageBanner';
import {getPublicLabels} from '@/lib/site';
import {safeImage,safeLink} from '@/lib/sitePresentation';
import './labels.css';
export const metadata:Metadata={title:'Nos labels',description:'Les labels fédéraux d’Avignon Handball et les engagements qu’ils reconnaissent.',alternates:{canonical:'/labels'}};
const federal='https://www.ffhandball.fr/vie-du-hand/sengager/se-developper/labels-clubs/';
export default async function LabelsPage(){
 const data=await getPublicLabels();
 const rows=data?.labels||[];
 const logo=safeImage(data?.logo,'/images/labels/club-label.png');
 return <main id="main-content" className="ah-labels-page ah-premium">
 <PageBanner eyebrow="Nos labels" title={<>Notre engagement, <span>une reconnaissance fédérale.</span></>} intro="Ces labels de la Fédération française de handball distinguent nos actions dans la formation, l’accueil et la diversification des pratiques. Les activités ouvertes cette saison sont présentées dans la rubrique Équipes et activités." image="/images/slider2.jpg" anchors={rows.map(r=>({id:'label-'+r.id,label:r.title}))} aside={<div className="ah-banner-seal"><img src={logo} alt="Club labellisé FFHandball"/>{rows.length>0&&<p><strong>{rows.length} / 10</strong>labels fédéraux obtenus</p>}</div>}/>
 <Container className="ah-premium-body">
 {!data?<p role="status" className="ah-labels-empty">Les labels sont temporairement indisponibles.</p>:rows.length===0?<p className="ah-labels-empty">Aucun label publié actuellement.</p>:<section aria-labelledby="labels-title" className="ah-labels-list"><h2 id="labels-title">Nos engagements reconnus</h2>{rows.map((row,i)=><article key={row.id} id={'label-'+row.id} className={'ah-label-feature '+(i%2?'ah-label-feature--reverse':'')}><div className="ah-label-visual">{row.image_url&&<img src={safeImage(row.image_url)} alt={'Logo fédéral '+row.title}/>}</div><div className="ah-label-copy"><h3>{row.title}</h3>{row.short_description&&<p className="ah-label-subtitle">{row.short_description}</p>}{row.description?.split(/\n\s*\n/).filter(Boolean).map((p,j)=><p key={j} className="ah-label-description">{p}</p>)}</div></article>)}</section>}
 <section className="ah-labels-proof"><div><h2>Une reconnaissance officielle</h2><p>Découvrez le dispositif et les engagements reconnus par la FFHandball.</p></div><div className="ah-labels-links">{data?.certificate&&<a href={safeLink(data.certificate)} target="_blank" rel="noreferrer"><i className="fa-solid fa-file-pdf" aria-hidden="true"/> Consulter notre attestation</a>}<a href={federal} target="_blank" rel="noreferrer"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/> Les labels FFHandball</a></div></section>
 </Container></main>
}
