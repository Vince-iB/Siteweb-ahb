'use client'
import {matchHref} from '../../lib/navigationContext.js'
import {partnerHref} from '../../lib/teamLinks.js'
import React,{useEffect,useState} from 'react'
import {shiftDay,weekendStart} from '../../lib/homePulse.js'
import {weekend,bilan,trips,unique,proximity,hordeWeekends,hordeInitialWeekend} from '../../lib/horde.js'
import {travelLinks} from '../../lib/travelModel.js'
import Atlas from './Atlas'
import {PartnerSpot} from './PartnerSpot'
import {Container} from '../ui/Container'
import {IvoryCard} from '../ui/IvoryCard'
import {ClearBand} from '../ui/ClearBand'
import './horde.css'
const date=d=>new Date(d+'T12:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'short',timeZone:'UTC'})
const km=n=>n==null?'—':Math.round(n).toLocaleString('fr-FR')+' km'
const figureIcons={'Victoires':'trophy','Nuls':'equals','Défaites':'xmark','Taux de victoire':'percent','Matchs':'calendar-days','Gymnases':'location-dot','Domicile':'house','Km A/R':'route','Extérieur':'bus','Matchs joués':'calendar-check'}
function Figures({items}){return <div className="ah-figures">{items.map(([a,b])=><div key={a}><i aria-hidden="true" className={'fa-solid fa-'+(figureIcons[a]||'chart-simple')}/><strong>{b}</strong><span>{a}</span></div>)}</div>}
function Recap({rows,all,origin}){
 const s=bilan(rows,all)

 return <>
 <Figures items={[['Victoires',s.win],['Nuls',s.draw],['Défaites',s.loss],['Taux de victoire',s.n?Math.round(100*s.win/s.n)+' %':'—']]}/>
 {!s.n&&<p className="ah-horde-status">{rows.length?"Résultats en attente de publication.":"Aucune rencontre pour cette sélection."}</p>}<div className="ah-scoreline">{[['futbol','Marqués',s.scored],['shield','Encaissés',s.against],['plus-minus','Écart',s.scored-s.against]].map(([icon,title,value])=><span key={title}><i className={'fa-solid fa-'+icon} aria-hidden="true"/> {value} <small>{title}</small></span>)}</div>
 <div className="ah-highlights">{[['Plus large victoire',s.best],['Meilleure attaque',s.attack],['Meilleure défense',s.defence]].map(([label,r],i)=>r&&<a key={label} href={matchHref(r.link,origin)}><i className={'fa-solid fa-'+['medal','bullseye','shield-halved'][i]} aria-hidden="true"/><small>{label}</small><strong>{r.score}</strong>{r.name} · {r.opponent}</a>)}
 {s.streak&&<span><small>Série de victoires</small>{s.streak.name} · {s.streak.n}</span>}</div>
 </>
}
function Directory({items,partners,origin,food=false}){
 return <div className="ah-map-list">{items.map(r=>{
 const link=travelLinks({destination:{latitude:r.xy?.[1],longitude:r.xy?.[0],name:r.venue,city:r.city,address:r.address}})
 return <article key={r.id} data-stat-partner={partners?r.id:undefined} data-stat-map={partners?(food?'restauration':''):undefined}>
 <a className="ah-map-name" href={partners?partnerHref(r):matchHref(r.link,origin)}>
 {r.crest&&<img alt="" src={r.crest}/>}<span>{r.name}{!partners&&<small>{date(r.date)} {r.time} · {r.opponent} {r.score&&' · '+r.score}</small>}</span></a>
 <p>{partners?r.address||r.category:[r.venue,r.city,r.km!=null&&!r.skip?km(r.km)+' A/R':null].filter(Boolean).join(' · ')||'Lieu à confirmer'}{r.distance!=null?' · '+r.distance.toFixed(1)+' km à vol d’oiseau':''}</p>
 <div className="ah-directions">{link&&<><a href={link.google} target="_blank" rel="noreferrer">Google Maps</a><a href={link.waze} target="_blank" rel="noreferrer">Waze</a></>}
 {r.phone&&<a href={'tel:'+r.phone.replace(/[^+0-9]/g,'')}>Appeler</a>}{r.site&&<a href={r.site} target="_blank" rel="noreferrer">Site web</a>}</div>
 </article>
 })}</div>
}
export function Horde({rows,day,clock,mode,logo,complete,origin,initialCategory=''}){
 const partners=mode==='partners',team=mode==='team',home=mode==='home'
 const activeWeekends=hordeWeekends(rows);
 const [tab,setTab]=useState(home?'week':mode),[sat,setSat]=useState(()=>hordeInitialWeekend(rows,day,clock))
 const [category,choose]=useState(partners?initialCategory:''),[side,change]=useState(''),[selected,pick]=useState([])
 const [here,locate]=useState(null),[notice,say]=useState(''),[frame,replay]=useState(null)
 const week=tab==='week',recap=week,season=tab==='season'
 const base=partners?rows:team?rows.filter(r=>!r.skip):season?rows.filter(r=>!r.skip):weekend(rows,sat)
 let list=base.filter(r=>(!category||(season?r.team:r.category)===category)&&(!side||side===r.side))
 if(here)list=list.map(r=>({...r,distance:r.xy?proximity(here,r.xy):null})).sort((a,b)=>(a.distance??Infinity)-(b.distance??Infinity))
 const played=list.filter(r=>r.done),actual=trips(played)
 const tally=week?trips(list):actual
 const full=t=>complete&&t.n>0&&t.known===t.n
 const meals=partners&&category==='Restauration'
 const stats=bilan(played)
 const visible=frame==null?list:played.slice(0,frame)
 useEffect(()=>{
  if(frame==null||frame>=played.length)return
  const t=setTimeout(()=>replay(frame+1),1050);return ()=>clearTimeout(t)
 },[frame,played.length])
 function reset(){pick([]);replay(null)}
 function switchTo(t){reset();choose('');change('');setTab(t)}
 const label=date(shiftDay(sat,-1))+' – '+date(shiftDay(sat,1))
 const panel=home?'Sur les traces de la Horde':partners?'Nos partenaires à proximité':'À domicile et en déplacement'
 const known=visible.filter(r=>r.xy)
 const cards=selected.length?visible.filter(r=>selected.includes(r.id)):visible
 const tools=<>
 <header><small>AVIGNON HANDBALL  /  {partners?'PARTENAIRES':team?'SAISON':'LA HORDE'}</small><h2>{panel}</h2></header>
 {home&&<div className="ah-tools">{[['week','Bilan & carte du week-end'],['season','Carte de la saison']].map(([key,title])=><button key={key} aria-pressed={tab===key} onClick={()=>switchTo(key)}>{title}</button>)}</div>}
 {!partners&&!complete&&<p>Certains résultats ou rencontres ne sont pas encore disponibles.</p>}
 {(week||recap)&&<div className="ah-tools"><button aria-label="Week-end précédent" disabled={!activeWeekends.some(w=>w<sat)} onClick={()=>{reset();setSat(activeWeekends.filter(w=>w<sat).at(-1)||sat)}}>←</button><b aria-live="polite">{label} {sat===weekendStart(day)&&day>=sat&&<small>· Week-end en cours</small>}</b><button aria-label="Week-end suivant" disabled={!activeWeekends.some(w=>w>sat)} onClick={()=>{reset();setSat(activeWeekends.find(w=>w>sat)||sat)}}>→</button></div>}
 {!team&&<div className="ah-tools">
 <select aria-label={partners?'Secteur':season?'Équipe':'Catégorie'} value={category} onChange={e=>{reset();choose(e.target.value)}}><option value="">{partners?'Tous les secteurs':season?'Toutes les équipes':'Toutes les catégories'}</option>
 {unique(rows.map(r=>season?r.team:r.category)).sort().map(k=><option key={k} value={k}>{season?rows.find(r=>r.team===k)?.name:k}</option>)}</select>
 {week&&<select aria-label="Lieu" value={side} onChange={e=>{reset();change(e.target.value)}}><option value="">Tous les lieux</option><option value="home">Domicile</option><option value="away">Extérieur</option></select>}
 {partners&&<button onClick={()=>{
 if(here){locate(null);say('');return}
 if(!navigator.geolocation){say('Localisation indisponible');return}
 say('Recherche de votre position…')
 navigator.geolocation.getCurrentPosition(p=>{locate([p.coords.longitude,p.coords.latitude]);say('Tri par proximité · position utilisée sur cet appareil uniquement');pick([])},()=>say('Position indisponible. Tous les partenaires restent consultables.'),{timeout:8000})
 }}>{here?'Annuler le tri':'Autour de moi'}</button>}</div>}
 {partners&&rows.some(r=>r.category==='Restauration')&&<aside className="ah-meal-panel"><button className="ah-meal" aria-pressed={meals} onClick={()=>{reset();choose(meals?'':'Restauration')}}><i className="fa-solid fa-utensils" aria-hidden="true"/> <span>Une petite ou une grande faim ?</span> <b aria-hidden="true">{meals?'×':'→'}</b></button>{meals&&<div className="ah-meal-logos">{rows.filter(r=>r.category==='Restauration').map(r=><PartnerSpot key={r.id} id={r.id} food href={r.site||partnerHref(r)} target={r.site?'_blank':undefined} rel="noreferrer" title={r.name}>{r.crest?<img src={r.crest} alt={r.name}/>:r.name}</PartnerSpot>)}<button onClick={()=>{reset();choose('')}}>Tous les partenaires</button></div>}</aside>}
 {notice&&<p role="status">{notice}</p>}
 </>
 const content=<>{recap&&<section className="ah-horde-recap"><h3>Bilan du week-end</h3><Recap origin={origin} rows={list} all={rows}/></section>}<>
 {!partners&&<>
 {!recap&&<Figures items={week?[['Matchs',list.length],['Gymnases',unique(list.map(r=>r.xy?.join(',')||r.venue)).length],['Domicile',list.filter(r=>r.side==='home').length],...(full(tally)?[['Km A/R',km(tally.km)]]:[['Extérieur',tally.n]])]:
 [['Victoires',stats.win],['Nuls',stats.draw],['Défaites',stats.loss],...(full(actual)?[['Km A/R',km(actual.km)]]:[['Matchs joués',stats.n]])]}/>}
 {!partners&&tally.n>0&&(!full(tally)?<p className="ah-route-note"><i className="fa-solid fa-route" aria-hidden="true"/> {tally.known}/{tally.n} trajets calculés</p>:<div className="ah-route-note"><i className="fa-solid fa-route" aria-hidden="true"/> Moy. {km(tally.avg)} A/R{tally.max&&<> · Plus long <a href={matchHref(tally.max.link,origin)}>{tally.max.opponent} · {km(tally.max.km)}</a></>}</div>)}
 {season&&<details><summary>Déplacements par équipe</summary><div className="ah-trips-grid">{unique(list.map(r=>r.team)).map(id=>{const group=list.filter(r=>r.team===id),s=trips(group.filter(r=>r.done));return <p key={id}><a href={'/equipes/'+group[0].slug+'?onglet=deplacements'}><strong>{group[0].name}</strong> <b>{s.n}</b> déplacement{s.n>1?'s':''}{full(s)?' · '+km(s.km):''}</a></p>})}</div></details>}
 {team&&played.length>0&&<div className="ah-tools"><button onClick={()=>{pick([]);replay(frame==null?1:null)}}>{frame==null?'Rejouer la saison':'Voir toute la saison'}</button>{frame!=null&&<span>{date(played[frame-1].date)} · {played[frame-1].opponent} · {played[frame-1].score}</span>}</div>}
 </>}
 {!list.length?<p>Aucun élément pour cette sélection.</p>:<>
 {known.length<visible.length&&<p>{visible.length-known.length} sans localisation</p>}
 {recap&&<h3 className="ah-horde-map-heading">Carte du week-end</h3>}<Atlas key={[tab,sat,category,side,frame==null].join('/')} rows={known} partners={partners} food={meals} week={week} logo={logo} selected={selected} onPick={pick}/>
 {selected.length>0&&<div className="ah-tools"><button onClick={()=>pick([])}>Tout afficher</button></div>}
 {(!partners||selected.length>0||here||meals)&&<Directory origin={origin} items={cards} partners={partners} food={meals}/>}
 </>}
 </></>
 // Page « Sur les traces de la Horde » : les réglages en ivoire, le bilan et la carte sur le fond clair.
 if(home)return <><Container className="ah-premium-body"><IvoryCard><section className="ah-horde" id="horde">{tools}</section></IvoryCard></Container><ClearBand dark><section className="ah-horde">{content}</section></ClearBand></>
 return <section className="ah-horde" id={partners?'carte-partenaires':'deplacements'}>{tools}{content}</section>
}
