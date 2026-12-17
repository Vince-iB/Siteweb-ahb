'use client'
import React,{useEffect,useState} from 'react'
import {homePulse,shiftDay} from '../../lib/homePulse.js'
import {weekend,bilan,trips,unique,proximity} from '../../lib/horde.js'
import {travelLinks} from '../../lib/travelModel.js'
import Atlas from './Atlas'
import './horde.css'
const date=d=>new Date(d+'T12:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'short',timeZone:'UTC'})
const km=n=>n==null?'—':Math.round(n).toLocaleString('fr-FR')+' km'
const figureIcons={'Victoires':'trophy','Nuls':'equals','Défaites':'xmark','Taux de victoire':'percent','Matchs':'calendar-days','Gymnases':'location-dot','Domicile':'house','Km A/R':'route','Extérieur':'bus','Matchs joués':'calendar-check'}
function Figures({items}){return <div className="ah-figures">{items.map(([a,b])=><div key={a}><i aria-hidden="true" className={'fa-solid fa-'+(figureIcons[a]||'chart-simple')}/><strong>{b}</strong><span>{a}</span></div>)}</div>}
function Recap({rows,all}){
 const s=bilan(rows,all)
 if(!s.n)return <p>Aucun résultat publié pour cette sélection.</p>
 return <>
 <Figures items={[['Victoires',s.win],['Nuls',s.draw],['Défaites',s.loss],['Taux de victoire',Math.round(100*s.win/s.n)+' %']]}/>
 <div className="ah-scoreline">{[['futbol','Marqués',s.scored],['shield','Encaissés',s.against],['plus-minus','Écart',s.scored-s.against]].map(([icon,title,value])=><span key={title}><i className={'fa-solid fa-'+icon} aria-hidden="true"/> {value} <small>{title}</small></span>)}</div>
 <div className="ah-highlights">{[['Plus large victoire',s.best],['Meilleure attaque',s.attack],['Meilleure défense',s.defence]].map(([label,r],i)=>r&&<a key={label} href={'/matchs/'+r.id}><i className={'fa-solid fa-'+['medal','bullseye','shield-halved'][i]} aria-hidden="true"/><small>{label}</small><strong>{r.score} ↗</strong>{r.name} · {r.opponent}</a>)}
 {s.streak&&<span><small>Série de victoires</small>{s.streak.name} · {s.streak.n}</span>}</div>
 </>
}
function Directory({items,partners}){
 return <div className="ah-map-list">{items.map(r=>{
 const link=travelLinks({destination:{latitude:r.xy?.[1],longitude:r.xy?.[0],name:r.venue,city:r.city,address:r.address}})
 return <article key={r.id}>
 <a className="ah-map-name" href={(partners?'/partenaires/':'/matchs/')+encodeURIComponent(r.id)}>
 {r.crest&&<img alt="" src={r.crest}/>}<span>{r.name}{!partners&&<small>{date(r.date)} {r.time} · {r.opponent} {r.score&&' · '+r.score}</small>}</span></a>
 <p>{partners?r.address||r.category:[r.venue,r.city,r.km!=null&&!r.skip?km(r.km)+' A/R':null].filter(Boolean).join(' · ')||'Lieu à confirmer'}{r.distance!=null?' · '+r.distance.toFixed(1)+' km à vol d’oiseau':''}</p>
 <div className="ah-directions">{link&&<><a href={link.google} target="_blank" rel="noreferrer">Google Maps ↗</a><a href={link.waze} target="_blank" rel="noreferrer">Waze ↗</a></>}
 {r.phone&&<a href={'tel:'+r.phone.replace(/[^+0-9]/g,'')}>Appeler</a>}{r.site&&<a href={r.site} target="_blank" rel="noreferrer">Site web ↗</a>}</div>
 </article>
 })}</div>
}
export function Horde({rows,day,mode,logo,complete}){
 const partners=mode==='partners',team=mode==='team',home=mode==='home'
 const pulse=homePulse([],day)
 const [tab,setTab]=useState(home?'bilan':mode),[sat,setSat]=useState(pulse.resultSaturday)
 const [category,choose]=useState(''),[side,change]=useState(''),[selected,pick]=useState([])
 const [here,locate]=useState(null),[notice,say]=useState(''),[frame,replay]=useState(null)
 const week=tab==='week',recap=tab==='bilan',season=tab==='season'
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
 function reset(){if(!partners)say('');pick([]);replay(null)}
 function switchTo(t){reset();choose('');change('');setTab(t);setSat(t==='week'?pulse.saturday:pulse.resultSaturday)}
 const label=date(shiftDay(sat,-1))+' – '+date(shiftDay(sat,1))
 const panel=home?'Sur les traces de la Horde':partners?'Nos partenaires à proximité':'À domicile et en déplacement'
 const known=visible.filter(r=>r.xy)
 const cards=selected.length?visible.filter(r=>selected.includes(r.id)):visible
 return <section className="ah-horde" id={home?'horde':partners?'carte-partenaires':'deplacements'}>
 <header><small>AVIGNON HANDBALL  /  {partners?'PARTENAIRES':team?'SAISON':'LA HORDE'}</small><h2>{panel}</h2></header>
 {home&&<div className="ah-tools">{[['bilan','Bilan du week-end'],['week','Carte du week-end'],['season','Carte de la saison']].map(([key,title])=><button key={key} aria-pressed={tab===key} onClick={()=>switchTo(key)}>{title}</button>)}</div>}
 {!partners&&!complete&&<p>Calendrier incomplet · chiffres provisoires</p>}
 {(week||recap)&&<div className="ah-tools"><button aria-label="Week-end précédent" onClick={()=>{reset();setSat(shiftDay(sat,-7))}}>←</button><b aria-live="polite">{label}</b><button aria-label="Week-end suivant" onClick={()=>{reset();setSat(shiftDay(sat,7))}}>→</button></div>}
 {!team&&!recap&&<div className="ah-tools">
 <select aria-label={partners?'Secteur':season?'Équipe':'Catégorie'} value={category} onChange={e=>{reset();choose(e.target.value)}}><option value="">{partners?'Tous les secteurs':season?'Toutes les équipes':'Toutes les catégories'}</option>
 {unique(rows.map(r=>season?r.team:r.category)).sort().map(k=><option key={k} value={k}>{season?rows.find(r=>r.team===k)?.name:k}</option>)}</select>
 {week&&<select aria-label="Lieu" value={side} onChange={e=>{reset();change(e.target.value)}}><option value="">Tous les lieux</option><option value="home">Domicile</option><option value="away">Extérieur</option></select>}
 {partners&&<button onClick={()=>{
 if(here){locate(null);say('');return}
 if(!navigator.geolocation){say('Localisation indisponible');return}
 say('Recherche de votre position…')
 navigator.geolocation.getCurrentPosition(p=>{locate([p.coords.longitude,p.coords.latitude]);say('Tri par proximité · position utilisée sur cet appareil uniquement');pick([])},()=>say('Position indisponible. Tous les partenaires restent consultables.'),{timeout:8000})
 }}>{here?'Annuler le tri':'Autour de moi'}</button>}</div>}
 {partners&&rows.some(r=>r.category==='Restauration')&&<aside className="ah-meal-panel"><button className="ah-meal" aria-pressed={meals} onClick={()=>{reset();choose(meals?'':'Restauration')}}><i className="fa-solid fa-utensils" aria-hidden="true"/> <span>Envie de manger avant ou après le match ?</span> <b aria-hidden="true">{meals?'×':'→'}</b></button>{meals&&<div className="ah-meal-logos">{rows.filter(r=>r.category==='Restauration').map(r=><a key={r.id} href={r.site||'/partenaires/'+encodeURIComponent(r.id)} target={r.site?'_blank':undefined} rel="noreferrer" title={r.name}>{r.crest?<img src={r.crest} alt={r.name}/>:r.name}</a>)}<button onClick={()=>{reset();choose('')}}>Tous les partenaires</button></div>}</aside>}
 {notice&&<p role="status">{notice}</p>}
 {recap?<Recap rows={list} all={rows}/>:<>
 {!partners&&<>
 <Figures items={week?[['Matchs',list.length],['Gymnases',unique(list.map(r=>r.xy?.join(',')||r.venue)).length],['Domicile',list.filter(r=>r.side==='home').length],...(full(tally)?[['Km A/R',km(tally.km)]]:[['Extérieur',tally.n]])]:
 [['Victoires',stats.win],['Nuls',stats.draw],['Défaites',stats.loss],...(full(actual)?[['Km A/R',km(actual.km)]]:[['Matchs joués',stats.n]])]}/>
 {!partners&&tally.n>0&&(!full(tally)?<p className="ah-route-note"><i className="fa-solid fa-route" aria-hidden="true"/> {tally.known}/{tally.n} trajets calculés</p>:<div className="ah-route-note"><i className="fa-solid fa-route" aria-hidden="true"/> Moy. {km(tally.avg)} A/R{tally.max&&<> · Plus long <a href={'/matchs/'+tally.max.id}>{tally.max.opponent} · {km(tally.max.km)} ↗</a></>}</div>)}
 {season&&<details><summary>Déplacements par équipe</summary>{unique(list.map(r=>r.team)).map(id=>{const group=list.filter(r=>r.team===id),s=trips(group.filter(r=>r.done));return <p key={id}><a href={'/equipes/'+id+'?onglet=deplacements'}>{group[0].name} → {s.n}{full(s)?' · '+km(s.km):''}</a></p>})}</details>}
 {team&&played.length>0&&<div className="ah-tools"><button onClick={()=>{pick([]);replay(frame==null?1:null)}}>{frame==null?'Rejouer la saison':'Voir toute la saison'}</button>{frame!=null&&<span>{date(played[frame-1].date)} · {played[frame-1].opponent} · {played[frame-1].score}</span>}</div>}
 </>}
 {!list.length?<p>Aucun élément pour cette sélection.</p>:<>
 {known.length<visible.length&&<p>{visible.length-known.length} sans localisation</p>}
 <Atlas key={[tab,sat,category,side,frame==null].join('/')} rows={known} partners={partners} week={week} logo={logo} selected={selected} onPick={pick}/>
 {selected.length>0&&<div className="ah-tools"><button onClick={()=>pick([])}>Tout afficher</button></div>}
 {(!partners||selected.length>0||here||meals)&&<Directory items={cards} partners={partners}/>}
 </>}
 </>}
 {home&&!season&&list.length>0&&<div className="ah-tools"><button disabled={notice==='Création…'||(recap&&!list.some(r=>r.done))} onClick={async()=>{say('Création…');try{const {poster}=await import('./hordePoster.js');await poster({list,label,week,logo});say('Image PNG prête · 1080 × 1350')}catch(e){console.error(e);say('Export indisponible. Réessayez.')}}}>Exporter pour Instagram ↓</button></div>}
 </section>
}
