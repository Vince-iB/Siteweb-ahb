import type {Metadata} from 'next';
import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {DescriptionText} from '@/components/site/DescriptionText';
import {getPublicEngagements} from '@/lib/site';
import {safeImage} from '@/lib/sitePresentation';
import './engagement.css';
export const metadata:Metadata={title:'Un club engagé',description:'Les actions éducatives, citoyennes et solidaires d’Avignon Handball.',alternates:{canonical:'/un-club-engage'}};
const marks:Record<string,string>={'eduquer-par-le-sport':'fa-school','accompagner-les-talents':'fa-graduation-cap','grandes-causes':'fa-hand-holding-heart','transmettre-et-responsabiliser':'fa-people-group'};
export default async function EngagementPage(){
 const actions=await getPublicEngagements();
 return <main id="main-content" className="ah-engage-page"><Container className="ah-engage-wrap">
 <Link href="/projet-club" className="ah-engage-back">← Le club</Link>
 <header className="ah-engage-hero"><div><p className="ah-engage-kicker">UN CLUB ENGAGÉ</p><h1>Bien plus qu’un<br/>club de handball.</h1><p>Sur le terrain comme en dehors, Avignon Handball fait vivre les valeurs du sport collectif : apprendre, transmettre, partager et s’engager.</p></div><div className="ah-engage-hero-mark" aria-hidden="true"><img src="/images/logo-club.png" alt=""/><span>LA FORCE<br/>D’UN CLAN</span></div></header>
 {actions===null?<p role="status">Les engagements sont temporairement indisponibles.</p>:actions.length===0?<p>Les actions du club seront présentées ici.</p>:<>
 <nav className="ah-engage-nav" aria-label="Nos engagements">{actions.map(a=><a key={a.id} href={'#'+a.slug}><i className={'fa-solid '+(marks[a.slug]||'fa-heart')} aria-hidden="true"/>{a.category||a.title}</a>)}</nav>
 <div className="ah-engage-list">{actions.map(a=>{
 const stats=(a.key_figures||'').split('\n').map(s=>s.split('|').map(v=>v.trim())).filter(s=>s.length===2&&s[0]&&s[1]);
 for(const [n,l] of [[a.children_count,'Participations d’enfants'],[a.sessions_count,'Interventions'],[a.hours_count,'Heures d’intervention']] as const)if(n!=null)stats.push([String(n),l]);
 return <article id={a.slug} key={a.id} className="ah-engage-feature">
 <div className={'ah-engage-visual '+(a.cover_url?'has-photo':'')} >{a.cover_url?<img src={safeImage(a.cover_url)} alt="" loading="lazy"/>:<><i className={'fa-solid '+(marks[a.slug]||'fa-heart')} aria-hidden="true"/><span>{a.category||a.title}</span></>}</div>
 <div className="ah-engage-copy"><h2>{a.title}</h2>{a.description&&<div className="ah-engage-description"><DescriptionText value={a.description}/></div>}{a.objectives&&<div className="ah-engage-objectives"><DescriptionText value={a.objectives}/></div>}
 {stats.length>0&&<div className="ah-engage-stats">{stats.map(([value,label],i)=><div key={i}><strong>{value}</strong><span>{label}</span></div>)}</div>}
 {!!a.news?.length&&<div className="ah-engage-news"><h3>À lire aussi</h3>{a.news.map(p=><Link key={p.slug} href={'/actualites/'+encodeURIComponent(p.slug)}>{p.title} →</Link>)}</div>}
 {(!!a.gallery?.length||a.report)&&<Link className="ah-engage-more" href={'/un-club-engage/'+encodeURIComponent(a.slug)}>Découvrir l’action en détail →</Link>}</div></article>})}</div></>}
 <section className="ah-engage-labels"><div><h2>Des engagements reconnus</h2><p>Découvrez les labels décernés par la Fédération française de handball.</p></div><Link href="/labels">Nos labels FFHandball →</Link></section>
 </Container></main>;
}
