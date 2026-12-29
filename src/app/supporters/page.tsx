import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Container} from '@/components/ui/Container';
import {PageAnchors} from '@/components/site/PageAnchors';
import {getHorde,hordeUrl} from '@/lib/horde';
import {getSite} from '@/lib/site';
import {parisDay,parisClock} from '@/lib/homePulse';
export async function generateMetadata():Promise<Metadata>{const {hero}=await getHorde();return {title:hero?.title||'La Horde',description:hero?.subtitle,alternates:{canonical:'/supporters'},robots:hero?undefined:{index:false,follow:false}};}
export default async function SupportersPage(){
 const {hero,sections}=await getHorde();if(!hero)notFound();
 const now=new Date(),day=parisDay(now),clock=parisClock(now);
 const data=sections.some(s=>s.id==='tribunes')?await getSite('sport'):null;
 const matches=(data?.matches||[]).filter(m=>m.team_side==='home'&&m.match_date&&(m.match_date>day||m.match_date===day&&(!m.match_time||m.match_time.slice(0,5)>=clock))&&m.home_score==null&&m.away_score==null&&!/annul|report|forfait/i.test(m.match_status||'')).sort((a,b)=>(a.match_date||'').localeCompare(b.match_date||'')||(a.match_time||'').localeCompare(b.match_time||'')).slice(0,6);
 const date=(v:string)=>new Date(v+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Paris'});
 return <main id="main-content" className="horde-page">
 <section className="ah-home-horde horde-hero"><div>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/images/horde/loup.webp" alt="" width={640} height={520} fetchPriority="high"/>
  <Container><h1>{hero.title}</h1><p>{hero.subtitle}</p>{hero.body&&<small>{hero.body}</small>}{hordeUrl(hero.link_url)&&hero.link_label&&<Link className="horde-button" href={hordeUrl(hero.link_url)}>{hero.link_label}</Link>}</Container>
 </div></section>
 <PageAnchors anchors={sections.map(s=>({id:s.id,label:s.title}))}/>
 <div className="horde-content">{sections.map(s=><section key={s.id} id={s.id} className={'horde-section horde-'+s.id}><div className="horde-section-copy"><h2>{s.title}</h2>{s.subtitle&&<p className="horde-subtitle">{s.subtitle}</p>}{s.body&&<p className="horde-text">{s.body}</p>}{hordeUrl(s.link_url)&&s.link_label&&<Link className="horde-button" href={hordeUrl(s.link_url)}>{s.link_label} <span aria-hidden="true">→</span></Link>}</div>{hordeUrl(s.image_url)&&<img className="horde-section-image" src={hordeUrl(s.image_url)} alt={s.title} loading="lazy"/>}{s.id==='tribunes'&&matches.length>0&&<div className="horde-fixtures">{matches.map(m=><article key={m.id}><time dateTime={m.match_date||undefined}>{date(m.match_date!)} {m.match_time?.slice(0,5)}</time><strong>{m.home_name} – {m.away_name}</strong><small>{data?.teams.find(t=>t.id===m.team_id)?.name}{m.venue?' · '+m.venue:''}</small></article>)}</div>}{s.gallery?.some(hordeUrl)&&<div className="horde-gallery">{s.gallery.filter(hordeUrl).map((src,i)=><a key={i} href={hordeUrl(src)} target="_blank" rel="noreferrer" aria-label={s.title+' – image '+(i+1)}><img src={hordeUrl(src)} alt={s.title+' – image '+(i+1)} loading="lazy"/></a>)}</div>}</section>)}</div>
 </main>
}
