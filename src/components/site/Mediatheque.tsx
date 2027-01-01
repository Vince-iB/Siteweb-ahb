'use client';
import {useEffect,useState} from 'react';
import {filterEvents} from '@/lib/mediatheque';
import type {MediaAccess,MediaEvent,MediaItem} from '@/lib/mediathequeAccess';
import {Crest} from './Crest';
import './mediatheque.css';
type Home={eyebrow:string;title:string;description:string;logo?:string};
const day=(d:string)=>new Intl.DateTimeFormat('fr-FR',{timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
const noFilter={text:'',date:'',category:'',sort:'desc'};
function CopyButton({item}:{item:MediaItem}){
 const [done,setDone]=useState('');
 async function copy(){
  const get=async()=>{const r=await fetch(`/api/mediatheque/${item.id}?copie`),d=await r.json();if(!r.ok)throw Error();return d.url as string;};
  try{if(typeof ClipboardItem==='undefined')await navigator.clipboard.writeText(await get());else await navigator.clipboard.write([new ClipboardItem({'text/plain':get().then(u=>new Blob([u],{type:'text/plain'}))})]);setDone('Copié');}catch{setDone('Impossible');}
  setTimeout(()=>setDone(''),1800);
 }
 return <button type="button" className="ah-media-secondary" aria-live="polite" onClick={()=>void copy()}>{done||'Copier'}</button>;
}
function EventBlock({event:e}:{event:MediaEvent}){
 const g=e.game;
 return <article className="ah-media-event">{g&&<div className="ah-media-game"><div><Crest url={g.home_logo||undefined} name={g.home}/><b>{g.home}</b></div><strong>{g.home_score??'-'} / {g.away_score??'-'}</strong><div><b>{g.away}</b><Crest url={g.away_logo||undefined} name={g.away}/></div></div>}
  <div className="ah-media-head"><p><span>{e.category}</span> {day(e.date)}</p><h3>{e.title}</h3>{e.description&&<p>{e.description}</p>}</div>
  <ul>{e.items.map(i=><li key={i.id}><div><b>{i.title||'Voir le contenu'}</b><small>{i.type}</small></div><div><a href={'/api/mediatheque/'+i.id} target="_blank" rel="noopener">Ouvrir</a><CopyButton item={i}/></div></li>)}</ul></article>;
}
/** Médiathèque des équipes : le code d'abord, puis la sélection qu'il ouvre, avec la recherche et les filtres. */
export function Mediatheque({home,matchId}:{home:Home;matchId:string}){
 const [data,setData]=useState<MediaAccess|null>(null),[code,setCode]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[filter,setFilter]=useState(noFilter),[only,setOnly]=useState(matchId);
 useEffect(()=>{const c=new AbortController();fetch('/api/mediatheque',{signal:c.signal,cache:'no-store'}).then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.error);setData(d);}).catch(e=>{if(e.name!=='AbortError'){setError(e.message);setData({unlocked:false,events:[]});}});return()=>c.abort();},[]);
 const events=data?.events||[],linked=only?events.filter(e=>e.match_id===only):[],list=filterEvents(events,filter),categories=[...new Set(events.map(e=>e.category))].sort((a,b)=>a.localeCompare(b,'fr'));
 const set=(p:Partial<typeof noFilter>)=>setFilter(f=>({...f,...p}));
 async function enter(){if(!code.trim()||busy)return;setBusy(true);setError('');
  try{const r=await fetch('/api/mediatheque',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})}),d=await r.json();if(!r.ok)throw Error(d.error);setCode('');setData(d);window.scrollTo({top:0});}
  catch(e){setError(e instanceof Error&&e.message?e.message:'Connexion impossible. Réessayez.');}finally{setBusy(false);}}
 async function quit(){await fetch('/api/mediatheque',{method:'DELETE'}).catch(()=>{});setFilter(noFilter);setData({unlocked:false,events:[]});}
 if(!data)return <div className="ah-media"><p role="status">Chargement…</p></div>;
 if(!data.unlocked||data.wait)return <div className="ah-media"><section className={'ah-media-hero'+(home.logo?' with-logo':'')}><div><p className="ah-media-eyebrow">{home.eyebrow}</p><h1>{home.title}</h1><p>{home.description}</p>
  <form onSubmit={e=>{e.preventDefault();void enter();}}><input aria-label="Code d’accès" placeholder="Code d’accès" value={code} onChange={e=>setCode(e.target.value)} maxLength={80} autoComplete="off" autoCapitalize="characters" spellCheck={false} required/><button disabled={busy}>{busy?'Un instant…':'Accéder'}</button>{error&&<p role="alert">{error}</p>}</form></div>{home.logo&&<img src={home.logo} alt=""/>}</section></div>;
 return <div className="ah-media"><header><div><p className="ah-media-eyebrow">Votre sélection</p><h1>Contenus disponibles</h1></div><button type="button" className="ah-media-secondary" onClick={()=>void quit()}>Quitter</button></header>
  {only?<><button type="button" className="ah-media-all" onClick={()=>setOnly('')}><i className="fa-solid fa-arrow-left" aria-hidden="true"/> Voir tous les contenus</button>{linked.length?<div className="ah-media-list">{linked.map(e=><EventBlock key={e.id} event={e}/>)}</div>:<p className="ah-media-empty">Votre code n’ouvre pas les vidéos de ce match.</p>}</>
  :<><div className="ah-media-filters"><label><span>Recherche</span><input type="search" placeholder="Titre, club, description, vidéo…" value={filter.text} onChange={e=>set({text:e.target.value})}/></label><label><span>Date</span><input type="date" value={filter.date} onChange={e=>set({date:e.target.value})}/></label><label><span>Catégorie</span><select value={filter.category} onChange={e=>set({category:e.target.value})}><option value="">Toutes</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label><span>Tri par date</span><select value={filter.sort} onChange={e=>set({sort:e.target.value})}><option value="desc">Plus récent d’abord</option><option value="asc">Plus ancien d’abord</option></select></label><button type="button" className="ah-media-secondary" onClick={()=>setFilter(noFilter)}>Réinitialiser</button></div>
   <p className="ah-media-count" role="status">{list.length} événement{list.length>1?'s':''}</p><div className="ah-media-list">{list.map(e=><EventBlock key={e.id} event={e}/>)}</div>{!list.length&&<p className="ah-media-empty">{events.length?'Aucun contenu ne correspond à votre recherche.':'Aucun contenu pour le moment.'}</p>}</>}
 </div>;
}
