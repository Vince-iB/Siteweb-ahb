import {IvoryCard} from '@/components/ui/IvoryCard';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import type {CSSProperties,ReactNode} from 'react';
import type {Metadata} from 'next';
import {Lilita_One} from 'next/font/google';
import {getStageContent} from '@/lib/stageContent';
import {datesPending,registrationLink,stageState} from '@/lib/stageModel';
import {activityScene,sleepsBefore,splitTitle,stageFun,stageTheme} from '@/lib/stageFun';
import {today,safeImage} from '@/lib/site';
import {Container} from '@/components/ui/Container';
import {DescriptionText} from '@/components/site/DescriptionText';
import {StageDates,PublicCoaches,DetailSection,DetailGallery,euro} from '@/components/site/StageContent';
import {StageActions} from '@/components/site/StageActions';
import {StageRegistration} from '@/components/site/StageRegistration';
import {StageWolves} from '@/components/site/StageWolves';
import {StageLandscape,StageScene} from '@/components/site/StageScenes';
import {StageIcon} from '@/components/site/StageIcons';
import './stage-fun.css';
const fun=Lilita_One({weight:'400',subsets:['latin'],variable:'--font-fun'});
const img='/images/stages/fun/';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const s=(await getStageContent()).stages.find(x=>x.slug===slug);return {title:s?.title||'Stage',description:s?.intro};}

const Text=({value}:{value:string})=><p className="whitespace-pre-wrap break-words"><DescriptionText value={value}/></p>;
const Block=({title,children,id,className=''}:{title:string;children:ReactNode;id?:string;className?:string})=><section id={id} className={'ah-fun-section '+className}><h2>{title}</h2>{children}</section>;
const perkIcon=(p:string)=>/sac/i.test(p)?'bag':/go[ûu]ter/i.test(p)?'snack':/patin/i.test(p)?'skate':/cin[ée]/i.test(p)?'cinema':'check';

export default async function StageDetail({params}:Props){
 const {slug}=await params,d=await getStageContent();
 if(!d.available)return <main id="main-content" className="ah-premium"><Container className="py-16">Les stages sont temporairement indisponibles.</Container></main>;
 const s=d.stages.find(x=>x.slug===slug);if(!s)notFound();
 const ended=stageState(s,today())==='finished',pending=datesPending(s),url=registrationLink(process.env.REGIE_URL,s.registration_token);
 const f=stageFun(s),theme=stageTheme(s),title=splitTitle(s.title),sleeps=sleepsBefore(s,today()),open=!ended&&s.registration_open,tariffs=(s.tariffs||[]).filter(t=>t.price!=null);
 const steps=f.day?[{icon:'start',name:'On arrive',text:f.day.arrival},...(f.day.picnic?[{icon:'picnic',name:'Pique-nique',text:'à apporter chaque jour'}]:[]),...(f.day.snack?[{icon:'snack',name:'Goûter',text:'offert'}]:[]),{icon:'home',name:'On repart',text:f.day.departure}]:[];
 return <main id="main-content" className={`ah-fun ah-fun-${theme} ${fun.variable}`}>
  <header className={'ah-fun-hero'+(ended?' is-ended':'')}>
   <div className="ah-fun-rays" aria-hidden="true"/><StageLandscape theme={theme}/>
   <div className="ah-fun-flakes" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{'--x':(i*37)%101+'%','--s':5+(i*7)%11+'px','--t':8+(i*5)%9+'s','--w':-(i*13)%17+'s'} as CSSProperties}/>)}</div>
   <Container className="ah-fun-hero-in">
    <div className="ah-fun-copy">
     <Link className="ah-fun-back" href="/stages-performance">← Tous les stages</Link>
     <h1><span>{title.name}</span>{title.period&&<small>{title.period}</small>}</h1>
     {ended?<p className="ah-fun-tag">Stage terminé</p>:<ul className="ah-fun-tags">{f.weeks.length?f.weeks.map(w=><li key={w.label}>{w.days?`${w.days[0].day===1?'1er':w.days[0].day} → ${w.text.replace(/^.*\bau\s+(?:[a-zé]+\s+)?(?=\d)/i,'').replace(/\s\d{4}$/,'')}`:w.text}</li>):<li><StageDates stage={s}/></li>}</ul>}
     {s.intro&&<p className="ah-fun-intro"><DescriptionText value={s.intro}/></p>}
     <div className="ah-fun-go">{open?<a href="#inscription" className="ah-fun-button">Je m’inscris !</a>:!ended&&<a href={f.activities.length?'#programme':'#presentation'} className="ah-fun-button">{f.activities.length?'Voir le programme':'Découvrir le stage'}</a>}{sleeps&&<p className="ah-fun-sleeps"><b>{sleeps}</b> {sleeps>1?'dodos':'dodo'} avant le stage !</p>}</div>
    </div>
    <StageWolves/>
   </Container>
   <svg className="ah-fun-drift" viewBox="0 0 1600 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q190-14 420 26T900 22T1300 30T1600 14V90H0Z"/></svg>
  </header>
  <Container className="ah-fun-body">
   <IvoryCard id="presentation" title="Présentation" className="ah-fun-about">
    <div className="ah-fun-about-grid"><div>
     {f.about==null?s.description&&<Text value={s.description}/>:f.about&&<Text value={f.about}/>}
     <ul className="ah-fun-facts">
      {s.audience&&<li><img src={img+'louveteau.webp'} alt="" width={224} height={371}/><div><b>Pour qui ?</b><DescriptionText value={s.audience}/></div></li>}
      <li><img src={img+'matches.webp'} alt="" width={179} height={171}/><div><b>Quand ?</b><StageDates stage={s}/>{s.hours&&!pending&&<><br/>{s.hours}</>}</div></li>
      {s.facility&&<li><img src={img+'mobilite.webp'} alt="" width={200} height={150}/><div><b>Où ?</b>{s.facility_id?<Link href={'/installations#gymnase-'+s.facility_id}>{s.facility}</Link>:s.facility}</div></li>}
     </ul>
    </div>{s.cover_url?<a className="ah-fun-poster" href={safeImage(s.cover_url)} target="_blank" rel="noopener"><img src={safeImage(s.cover_url)} alt={'Affiche du stage '+s.title}/></a>:<img className="ah-fun-about-wolf" src={img+'gardienne.webp'} alt="" width={422} height={590}/>}</div>
   </IvoryCard>
   {(f.activities.length>0||f.programme)&&<Block id="programme" title="Au programme">{f.programme&&<div className="ah-fun-card"><Text value={f.programme}/></div>}{f.activities.length>0&&<ul className="ah-fun-tiles" style={{'--n':Math.min(Math.max(f.activities.length,3),6)} as CSSProperties}>{f.activities.map((a,i)=><li key={i}><StageScene name={activityScene(a)}/><h3>{a}</h3></li>)}</ul>}</Block>}
   {!ended&&(f.weeks.length>0||f.price||tariffs.length>0||f.perks.length>0||f.terms||s.capacity!=null)&&<Block title={f.weeks.length>1?'Choisis ta semaine':f.weeks.length?'Ta semaine':f.price||tariffs.length?'Le tarif':'Bon à savoir'} className={f.weeks.length?'has-wolf':''}>{f.weeks.length>0&&<img className="ah-fun-peek" src={img+'gardienne.webp'} alt="" width={422} height={590}/>}<div className="ah-fun-weeks">
    {f.weeks.map(w=><article key={w.label} className="ah-fun-card ah-fun-week"><h3>{w.label}</h3>{w.days&&<ol aria-hidden="true">{w.days.map(x=><li key={x.day}><small>{x.letter}</small>{x.day}</li>)}</ol>}<p>{w.text}</p>{s.hours&&!pending&&<p className="ah-fun-hours">{s.hours}</p>}</article>)}
    {(f.price||tariffs.length>0||f.perks.length>0)&&<article className="ah-fun-card ah-fun-price">{f.price&&<p className="ah-fun-amount"><b>{f.price.amount} €</b>{f.price.unit}</p>}{tariffs.map((t,i)=><p key={i} className="ah-fun-amount"><b>{euro(Number(t.price))}</b>{t.name}</p>)}{f.perks.length>0&&<ul>{f.perks.map(p=><li key={p}><StageIcon name={perkIcon(p)}/>{p}</li>)}</ul>}</article>}
   </div>{(f.terms||s.capacity!=null)&&<div className="ah-fun-terms">{f.terms&&<Text value={f.terms}/>}{s.capacity!=null&&<p>Capacité : {s.capacity} participants</p>}</div>}</Block>}
   {!ended&&(steps.length>0||f.needs)&&<Block title={steps.length?'Ta journée':'À prévoir'}>{steps.length>0&&<ol className="ah-fun-day">{steps.map(x=><li key={x.name} className="ah-fun-card"><StageIcon name={x.icon}/><h3>{x.name}</h3><p>{x.text}</p></li>)}</ol>}{f.needs&&<div className="ah-fun-card"><Text value={f.needs}/></div>}</Block>}
   <div className="ah-fun-more"><PublicCoaches coaches={s.coaches}/><DetailSection title="Bilan du stage" text={s.report}/><DetailGallery gallery={s.gallery} label="Galerie du stage"/></div>
  </Container>
  <div className="ah-fun-end"><StageLandscape theme={theme}/><Container>
   <div className="ah-fun-join"><img className="ah-fun-join-a" src={img+'gardien.webp'} alt="" width={493} height={596}/><img className="ah-fun-join-b" src={img+'louvette.webp'} alt="" width={145} height={413}/>
    <div className="ah-fun-card">
     {!ended&&<div className="ah-fun-join-main" id={s.external_registration_url||!open?'inscription':undefined}><h2>{open?'Rejoins la meute !':'Bientôt dans la meute ?'}</h2>
      {open?s.external_registration_url&&<><a className="ah-fun-button" href={s.external_registration_url} target="_blank" rel="noopener noreferrer">S’inscrire sur Billetweb</a><p>Les inscriptions et les disponibilités sont gérées sur Billetweb.</p></>:<p>{pending?'Les inscriptions ne sont pas encore ouvertes.':'Les inscriptions ne sont pas ouvertes pour le moment.'}</p>}
      {f.contact&&<div className="ah-fun-contact"><p>Une question ? <b>{f.contact.name}</b> te répond.</p>{f.contact.phone&&<a href={'tel:'+f.contact.phone.replace(/\D/g,'')}>{f.contact.phone}</a>}{f.contact.email&&<a href={'mailto:'+f.contact.email}>{f.contact.email}</a>}</div>}
     </div>}
     {open&&!s.external_registration_url?<StageRegistration url={url}/>:!open&&s.payment_mode==='payment'&&url?<StageRegistration url={url} closed/>:null}
     <StageActions stage={pending?{...s,show_in_agenda:false}:s} ended={ended}/>
    </div>
   </div></Container></div>
 </main>;
}
