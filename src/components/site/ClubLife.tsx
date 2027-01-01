'use client';
import {activityHref,teamHref} from '@/lib/teamLinks';
import {DescriptionText} from '@/components/site/DescriptionText';
import {organisationCategories} from '@/lib/orgCategories';
import {Fragment,useRef,useState} from 'react';
import {staffAvatarUrl} from '@/lib/staffAvatars';
import Link from 'next/link';
import type {ClubLifeData,SiteFacility} from '@/lib/site';
import {safeImage} from '@/lib/sitePresentation';
import TravelMap from './TravelMap';
import {sessionTeamIds,facilityLabel} from '@/lib/clubLifeModel';
import {PhotoGallery} from './PhotoGallery';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {ClearBand} from '@/components/ui/ClearBand';
import {Crest} from './Crest';
import {useNativeContent} from './VisualPage';
import {organisationRows,publicTitles,guestCoaches,GUEST_SECTION,GUEST_TITLE} from '@/lib/publicClubLayout';

export function Facilities({data,overview=false}:{data:ClubLifeData;overview?:boolean}){const [kind,setKind]=useState('all');const all=data.facilities.filter(f=>f.facility_type!=='opponent').sort((a,b)=>(a.sort_order||0)-(b.sort_order||0)||a.name.localeCompare(b.name)).map((f,i)=>({...f,map_number:i+1}));const facilities=all.filter(f=>kind==='all'||(f.facility_type||'club')===kind);const map=<div className="space-y-4">{!overview&&<h2 className="ah-ribbon">Les gymnases du clan</h2>}<p>Les équipes s’entraînent dans trois gymnases avignonnais, sur le terrain de Beach Handball et dans les salles de nos clubs partenaires. Consultez le lieu indiqué sur votre planning avant de vous déplacer.</p><div className="flex gap-2 flex-wrap" role="group" aria-label="Filtrer les installations">{[['all','Toutes'],['club','Club'],['convention','Conventions']].map(([value,label])=><button type="button" key={value} onClick={()=>setKind(value)} aria-pressed={kind===value} className={`rounded-full border border-club-blue px-4 py-2 font-semibold ${kind===value?'bg-club-blue text-white':'bg-white text-club-blue'}`}>{label}</button>)}</div>{facilities.length>0&&<TravelMap key={kind+facilities.map(f=>f.id).join(',')} locations={facilities} initialShown hideLegend/>}</div>,list=<>{!facilities.length&&<p>Aucune installation publiée dans cette sélection.</p>}<div className="grid md:grid-cols-2 gap-6">{facilities.map(f=>overview?<Link key={f.id} href={`/installations#gymnase-${f.id}`} className="ah-facility-overview"><FacilityPhoto key={f.photo_url||f.id} facility={f}/><div className="ah-facility-copy"><h3><span className='ah-map-number' style={{background:f.color|| (f.facility_type==='convention'?'#9a6814':'#234c91')}}>{f.map_number}</span> {f.name}</h3>{f.facility_type==='convention'&&<small className="block text-xs font-medium opacity-80">Entente Avenir 84</small>}<p>{[f.address,f.city].filter(Boolean).join(', ')}</p><span>Voir l’installation <i className="fa-solid fa-chevron-right" aria-hidden="true"/></span></div></Link>:<FacilityCard key={f.id} facility={f} data={data}/>)}</div></>;return overview?<div className="space-y-8">{map}{list}</div>:<><Container className="ah-premium-body"><IvoryCard id="carte">{map}</IvoryCard></Container><ClearBand dark id="gymnases">{list}</ClearBand></>}
const gymTitle=(f:SiteFacility)=>{const city=f.city?.replace(/^\d{5}\s*/,'').trim();return city&&f.name.toLocaleLowerCase('fr').endsWith(city.toLocaleLowerCase('fr'))?f.name.slice(0,f.name.length-city.length).replace(/[\s–—-]+$/,''):f.name;};
function FacilityPhoto({facility:f}:{facility:SiteFacility}){const src=safeImage(f.photo_url,'');const [failed,setFailed]=useState(false);return src&&!failed?<img className="ah-facility-photo" src={src} alt={`Photo de ${f.name}`} loading="lazy" onError={()=>setFailed(true)}/>:null;}
function FacilityCard({facility:f,data}:{facility:SiteFacility;data:ClubLifeData}){
 const sessions=data.training.filter(s=>s.facility_id===f.id);const coords=f.latitude!=null&&f.longitude!=null?`${f.latitude},${f.longitude}`:[f.name,f.address,f.city].filter(Boolean).join(', ');
 const address=[f.address,f.city].filter(Boolean).filter((part,i,a)=>i===0||!a[0]?.toLocaleLowerCase('fr').includes(part!.toLocaleLowerCase('fr'))).join(', ');
 return <article id={`gymnase-${f.id}`} className="ah-facility-card scroll-mt-24"><header className="ah-facility-overview ah-facility-heading"><FacilityPhoto key={f.photo_url||f.id} facility={f}/><div className="ah-facility-copy"><div className="ah-facility-name"><span className="ah-map-number" style={{background:f.color||(f.facility_type==='convention'?'#9a6814':'#234c91')}}>{f.map_number}</span>{f.club_logo&&<img src={safeImage(f.club_logo)} alt="" className="ah-facility-crest"/>}<h3>{gymTitle(f)}</h3></div>{f.facility_type==='convention'&&<small>Entente Avenir 84</small>}<p>{address||'Adresse à confirmer'}</p></div></header>
 <div className="ah-facility-actions">{coords&&<a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coords)}`} target="_blank" rel="noreferrer" aria-label="Itinéraire Google Maps"><i className="fa-solid fa-map-location-dot" aria-hidden="true"/> Maps</a>}{coords&&<a href={`https://www.waze.com/ul?q=${encodeURIComponent(coords)}&navigate=yes`} target="_blank" rel="noreferrer" aria-label="Itinéraire Waze"><i className="fa-brands fa-waze" aria-hidden="true"/> Waze</a>}<Link href={`/entrainements?gymnase=${encodeURIComponent(f.id)}`}><i className="fa-solid fa-calendar-days" aria-hidden="true"/> Entraînements</Link></div>
 {(f.photo_url||f.gallery?.length||f.description||f.access_info||f.equipment)&&<details className="ah-facility-detail"><summary>Voir le gymnase <i className="fa-solid fa-chevron-down" aria-hidden="true"/></summary><div className="p-4 space-y-3"><div className="ah-facility-gallery"><PhotoGallery images={[...new Set([f.photo_url,...(f.gallery||[])].filter((u):u is string=>!!u))].map(url=>({url,alt:f.name}))} label={`Photos ${f.name}`}/></div>{f.description&&<p className="whitespace-pre-wrap"><DescriptionText value={f.description}/></p>}{f.access_info&&<p><b>Accès / stationnement : </b><DescriptionText value={f.access_info}/></p>}{f.equipment&&<p><b>Équipements : </b><DescriptionText value={f.equipment}/></p>}</div></details>}
 </article>
}
type Person=ClubLifeData['people'][number]&{titles:string[]};
function Portrait({photo,avatar,name}:{photo?:string;avatar?:string|null;name:string}){
 const src=safeImage(photo,''); const [failed,setFailed]=useState(false);const isPhoto=!!src&&!failed;
 return <div className={`ah-person-portrait${isPhoto?'':' ah-person-avatar'}`}><img src={isPhoto?src:staffAvatarUrl(avatar)} alt={isPhoto?`Portrait de ${name}`:'Avatar du clan'} loading="lazy" onError={isPhoto?()=>setFailed(true):undefined}/></div>;
}
function TeamPanel({name,teams}:{name:string;teams:ClubLifeData['teams']}){
 const dialog=useRef<HTMLDialogElement>(null);
 const count=teams.length;
 if(!count)return null;
 const label=`Voir ${count} équipe${count>1?'s':''}`;
 return <div className="ah-person-teams"><button type="button" className="ah-person-team-trigger" aria-haspopup="dialog" aria-label={`${label} — ${name}`} onClick={()=>dialog.current?.showModal()}>{label}<span aria-hidden="true">⌄</span></button>
 <dialog ref={dialog} className="ah-person-team-dialog" aria-label={`Équipes de ${name}`} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close();}}><div className="ah-team-dialog-inner"><header className="ah-team-dialog-header"><div><small>ENCADREMENT SPORTIF</small><h3>Équipes de {name}</h3></div><button type="button" aria-label="Fermer la liste des équipes" onClick={()=>dialog.current?.close()}>×</button></header><ul>{teams.map(t=><li key={t.id}><Link className="ah-person-team-link" href={teamHref(t)} onClick={()=>dialog.current?.close()}><span>{t.name}</span><span aria-hidden="true">↗</span></Link></li>)}</ul></div></dialog></div>;
}
function PersonCard({p,dark=false,data}:{p:Person;dark?:boolean;data:ClubLifeData}){
 const teams=data.teams;
 const memberActivities=data.activities.filter(a=>(p.activity_refs||[]).includes(a.id)||data.coaches.some(c=>c.team_id===a.id&&c.name===p.name)&&new Set(data.people.filter(x=>x.name===p.name).map(x=>x.staff_id||x.id)).size===1);
 const memberTeams=teams.filter(t=>(p.team_refs||[]).includes(t.id));return <article className={`ah-person ah-person-uniform ${dark?'ah-person-dark':''}`}>
 <Portrait key={p.photo_url||p.id} photo={p.photo_url} avatar={p.avatar_id} name={p.name}/><div className="ah-person-copy"><h3>{p.name}</h3>{publicTitles(p.titles).map(title=><p className="ah-person-role" key={title}>{title}</p>)}<TeamPanel name={p.name} teams={memberTeams}/>{memberActivities.map(a=><Link className="ah-person-team-trigger ah-person-activity-link" key={a.id} href={/babyhand/i.test(a.name)?"/ahkademie#louveteaux":activityHref(a)}>{a.name} <span aria-hidden="true">↗</span></Link>)}</div></article>;
}
function ClubMark({name,logo}:{name:string;logo?:string|null}){
 const src=safeImage(logo||'','');const [failed,setFailed]=useState(false);
 return <div className="ah-person-club"><img src={src&&!failed?src:'/images/club-generique.svg'} alt="" loading="lazy" onError={src&&!failed?()=>setFailed(true):undefined}/><span>{name}</span></div>;
}
/** Présentés à part : ils encadrent une équipe d'entente mais restent licenciés dans leur club. */
function GuestCoaches({data}:{data:ClubLifeData}){
 const guests=guestCoaches(data.people) as ClubLifeData['people'];if(!guests.length)return null;
 return <ClearBand id={'equipe-'+GUEST_SECTION}><h2 className="ah-ribbon">{GUEST_TITLE}</h2><p className="ah-guest-note">Licenciés dans leur club, ils encadrent avec nous les équipes des ententes.</p><div className="ah-person-rows ah-org-uniform"><div className="ah-person-row">{guests.map(p=><article key={p.id} className="ah-person ah-person-uniform ah-person-dark ah-person-guest"><Portrait key={p.photo_url||p.id} photo={p.photo_url} avatar={p.avatar_id} name={p.name}/><div className="ah-person-copy"><h3>{p.name}</h3><ClubMark name={p.club_name!} logo={p.club_logo}/><TeamPanel name={p.name} teams={data.teams.filter(t=>p.team_refs?.includes(t.id))}/></div></article>)}</div></div></ClearBand>;
}
function PersonRows({data,section,dark=false,staff=false}:{data:ClubLifeData;section:string;dark?:boolean;staff?:boolean}){const original=organisationRows(data.people,section);const members=original.flatMap(r=>r.members);const rows=staff?Array.from({length:Math.ceil(members.length/4)},(_,i)=>({row:i+1,members:members.slice(i*4,i*4+4)})):original;if(!rows.length)return null;return <div className={`ah-person-rows ${staff?'ah-staff-uniform':'ah-org-uniform'}`}>{rows.map(({row,members})=><div key={row} className="ah-person-row">{members.map((p:Person)=><PersonCard key={p.id} p={p} data={data} dark={dark}/>)}</div>)}</div>}
export function CoachGroups({data,dark=false,staff=false}:{data:ClubLifeData;dark?:boolean;staff?:boolean}){return <PersonRows data={data} section="coaches" dark={dark} staff={staff}/>;}
/** Le bureau dans le cadre ivoire, les autres groupes sur le fond clair habituel. */
export function Organisation({data}:{data:ClubLifeData}){
 const edits=useNativeContent();
 const group=(key:string,title:string)=>{if(!organisationRows(data.people,key).length)return null;const rows=<PersonRows data={data} section={key} dark/>;return key==='bureau'?<Container className="ah-premium-body"><IvoryCard id={'equipe-'+key} title={title}>{rows}</IvoryCard></Container>:<ClearBand id={'equipe-'+key}><h2 className="ah-ribbon">{title}</h2>{rows}</ClearBand>;};
 return <>{organisationCategories(data.settings,data.people,edits.orgOrder||data.settings?.orgOrder||[]).map(({id,title})=><Fragment key={id}>{group(id,title)}{id==='coaches'&&<GuestCoaches data={data}/>}</Fragment>)}</>;
}
function ConventionClub({club,fullPage}:{club:{name:string;logo_url?:string;website?:string|null};fullPage:boolean}){
 const logo=safeImage(club.logo_url,'');const [failed,setFailed]=useState(false);
 const hasLogo=!!logo&&!failed;
 const site=/^https?:\/\//i.test(club.website||'')?club.website!:'';
 const look=fullPage?'ah-convention-club':'flex flex-col items-center justify-start text-center gap-2 min-w-0 p-3 rounded-lg bg-club-blue/5 border border-club-blue/10';
 const content=<>
 {hasLogo?<img src={logo} alt="" className={fullPage?'ah-convention-club-logo':'w-16 h-16 object-contain'} loading="lazy" onError={()=>setFailed(true)}/>:<img src="/images/club-generique.svg" alt="Écusson générique" className={fullPage?'ah-convention-club-logo':'w-16 h-16 object-contain'} loading="lazy"/>}
 <span className={fullPage?'ah-convention-club-name':'text-sm font-semibold text-club-blue-darkest leading-snug break-words'}>{club.name}</span>
 {site&&<span className="ah-convention-club-site">Voir le site <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/></span>}</>;
 return site?<a className={look+' ah-convention-club-link'} href={site} target="_blank" rel="noopener noreferrer" aria-label={`${club.name} : voir le site (nouvel onglet)`}>{content}</a>:<div className={look}>{content}</div>;
}
function ConventionDescription({description,fullPage}:{description:string;fullPage:boolean}){
 return <div className={fullPage?'ah-convention-copy':'space-y-4 max-w-4xl text-ink leading-relaxed'}>{description.split(/\n\s*\n/).filter(Boolean).map((part,i)=>{
 const [first,...rest]=part.split('\n');const heading=rest.length>0&&first.length>4&&first===first.toLocaleUpperCase('fr')&&/[A-ZÀ-Ÿ]/.test(first);
 const lines=rest.filter(Boolean);const timeline=fullPage&&lines.length>1&&lines.every(line=>/^\d{4}(?:-\d{4})?(?: et \d{4}-\d{4})?\s*:/.test(line));
 return heading?<div key={i} className={fullPage?'ah-convention-highlight':'border-l-4 border-club-yellow bg-club-blue/5 px-4 py-3 rounded-r-md'}><h3 className={fullPage?'':'font-display text-2xl text-club-blue'}>{first}</h3>{timeline?<ol className="ah-convention-timeline">{lines.map((line,j)=>{const colon=line.indexOf(':');return <li key={j}><strong>{line.slice(0,colon).trim()}</strong><span>{line.slice(colon+1).trim()}</span></li>})}</ol>:<p className="whitespace-pre-wrap mt-1">{rest.join('\n')}</p>}</div>:<p key={i} className="whitespace-pre-wrap">{part}</p>;
 })}</div>;
}
export function ConventionList({data,teamId}:{data:ClubLifeData;teamId?:string}){
 const conventions=data.conventions.filter(c=>!teamId||c.team_refs.includes(teamId));const fullPage=!teamId;
 return <div className={fullPage?'ah-convention-list':'grid gap-8'}>{!conventions.length&&<p>Aucune convention disponible pour le moment.</p>}{conventions.map(c=>{
 const facilities=data.facilities.filter(f=>(c.facility_refs||[]).includes(f.id)||data.training.some(s=>s.facility_id===f.id&&sessionTeamIds(s).some(id=>c.team_refs.includes(id))));
 const linkedTeams=data.teams.filter(t=>c.team_refs.includes(t.id));
 return <article id={`convention-${c.id}`} className={fullPage?'ah-convention-card scroll-mt-24':'bg-white border border-club-blue/15 border-t-4 border-t-club-yellow p-5 sm:p-8 rounded-xl shadow-sm scroll-mt-24'} key={c.id}>
 <header className={fullPage?'ah-convention-header':'mb-5'}>{fullPage&&c.season&&<p className="ah-convention-season">Saison {c.season}</p>}<h2 className={fullPage?'ah-convention-title':'font-display text-4xl sm:text-5xl text-club-blue leading-tight'}>{c.title}</h2>{!fullPage&&c.season&&<p className="text-sm font-semibold text-club-blue/80 mt-1">Saison {c.season}</p>}</header>
 <div className={fullPage?`ah-convention-content${!c.clubs.length?' ah-convention-content--solo':''}`:undefined}>
 {c.description&&<ConventionDescription description={c.description} fullPage={fullPage}/>}
 {c.clubs.length>0&&<div className={fullPage?'ah-convention-clubs':'mt-7'}><h3 className={fullPage?'ah-convention-clubs-title':'font-display text-2xl uppercase text-club-blue mb-3'}>Les clubs de l’entente</h3><div className={fullPage?'ah-convention-club-grid':'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3'}>{c.clubs.map((x,i)=><ConventionClub key={x.name+'-'+i+'-'+(x.logo_url||'')} club={x} fullPage={fullPage}/>)}</div></div>}
 </div>
 {!teamId&&linkedTeams.length>0&&<div className="ah-convention-actions">{linkedTeams.map(t=><Link className="ah-convention-cta" key={t.id} href={teamHref(t)}>Découvrir l’équipe {t.name}</Link>)}</div>}
 {facilities.length>0&&<div className={fullPage?'ah-convention-facilities':'border-t border-club-blue/10 pt-4 mt-6'}><h3 className={fullPage?'':'font-display text-xl text-club-blue mb-2'}>Installations utilisées</h3><div className={fullPage?'ah-convention-facility-links':undefined}>{facilities.map(f=><Link className={fullPage?'ah-convention-facility-link':'block underline text-sm py-1'} key={f.id} href={`/installations#gymnase-${f.id}`}>{facilityLabel(f)}</Link>)}</div></div>}</article>})}</div>;
}
