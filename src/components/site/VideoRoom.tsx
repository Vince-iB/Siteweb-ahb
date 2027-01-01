'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {itemLabel} from '@/lib/matchVideos';
import type {VideoAccess,VideoEvent,VideoItem} from '@/lib/videoAccess';
import './videos.css';
export type MatchCard={id:string;href:string;home_name:string;away_name:string;home_logo?:string;away_logo?:string;score:string};
const day=(d:string)=>new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
const icon=(i:VideoItem)=>i.kind==='photo'?'fa-solid fa-images':'fa-solid fa-circle-play';
const Items=({items}:{items:VideoItem[]})=><div className="ah-video-items">{items.map(i=><a key={i.id} href={'/api/videos/'+i.id} target="_blank" rel="noopener"><i className={icon(i)} aria-hidden="true"/><span>{itemLabel(i)}</span></a>)}</div>;
function CodeForm({query,onOpen,intro}:{query:string;onOpen:(v:VideoAccess)=>void;intro:string}){
 const [code,setCode]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function send(){if(!code.trim()||busy)return;setBusy(true);setError('');
  try{const r=await fetch('/api/videos'+query,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})}),d=await r.json();if(!r.ok)throw Error(d.error);onOpen(d);}
  catch(e){setError(e instanceof Error&&e.message?e.message:'Connexion impossible. Réessayez.');}finally{setBusy(false);}}
 return <form className="ah-video-code" onSubmit={e=>{e.preventDefault();void send();}}><p><i className="fa-solid fa-lock" aria-hidden="true"/> {intro}</p><div><input aria-label="Code d’accès" placeholder="Code d’accès" value={code} onChange={e=>setCode(e.target.value)} maxLength={80} autoComplete="off" autoCapitalize="characters" spellCheck={false} required/><button className="ah-action" disabled={busy}>{busy?'Un instant…':'Voir'}</button></div>{error&&<p role="alert">{error}</p>}</form>;
}
function useVideos(query:string){
 const [data,setData]=useState<VideoAccess|null>(null),[error,setError]=useState('');
 useEffect(()=>{const c=new AbortController();fetch('/api/videos'+query,{signal:c.signal,cache:'no-store'}).then(async r=>{const d=await r.json();if(r.ok)setData(d);else setError(d.error);}).catch(e=>{if(e.name!=='AbortError')setError('Les vidéos sont momentanément indisponibles.');});return()=>c.abort();},[query]);
 return {data,setData,error};
}
/** Sur la fiche d'un match : les boutons tout de suite, ou le code à entrer une seule fois. */
export function MatchVideos({matchId}:{matchId:string}){
 const query='?match='+matchId,{data,setData,error}=useVideos(query);
 return <section id="videos" className="ah-match-panel ah-video-panel"><h2><i className="fa-solid fa-circle-play" aria-hidden="true"/> Revoir le match</h2>
  {error?<p role="alert">{error}</p>:!data?<p role="status">Chargement…</p>:<>{data.events.map(e=><Items key={e.id} items={e.items}/>)}
  {data.locked>0&&(data.unlocked?<p>Votre code n’ouvre pas les vidéos de cette équipe.</p>:null)}
  {data.locked>0&&<CodeForm query={query} onOpen={setData} intro="Vidéo réservée à l’équipe et aux familles. Entrez le code une fois, l’appareil s’en souvient."/>}</>}
 </section>;
}
/** Page « Vidéos » : tout ce que le code ouvre, équipe par équipe. */
export function VideoRoom({matches,teams,initialTeam=''}:{matches:MatchCard[];teams:{id:string;name:string}[];initialTeam?:string}){
 const {data,setData,error}=useVideos(''),[team,setTeam]=useState(initialTeam);
 const leave=async()=>{await fetch('/api/videos',{method:'DELETE'}).catch(()=>{});const r=await fetch('/api/videos',{cache:'no-store'});if(r.ok)setData(await r.json());};
 if(error)return <p role="alert">{error}</p>;if(!data)return <p role="status">Chargement…</p>;
 const name=(e:VideoEvent)=>teams.find(t=>t.id===e.team_id)?.name||e.category,present=[...new Map(data.events.map(e=>[e.team_id||e.category,name(e)]))],chosen=present.some(([id])=>id===team)?team:'',list=data.events.filter(e=>!chosen||(e.team_id||e.category)===chosen);
 return <div className="ah-video-room">
  {!data.unlocked&&data.locked>0&&<CodeForm query="" onOpen={setData} intro="Entrez le code donné par votre équipe pour voir ses vidéos et ses photos."/>}
  {(present.length>1||data.unlocked)&&<div className="ah-video-tools">{present.length>1&&<div role="group" aria-label="Équipe">{[['','Toutes'],...present].map(([id,l])=><button type="button" key={id} aria-pressed={chosen===id} onClick={()=>setTeam(id)}>{l}</button>)}</div>}{data.unlocked&&<button type="button" className="ah-video-leave" onClick={()=>void leave()}>Changer de code</button>}</div>}
  <div className="ah-video-grid">{list.map(e=>{const m=matches.find(m=>m.id===e.match_id);return <article key={e.id}><small>{day(e.date)} · {name(e)}</small><h3>{m?<Link href={m.href}>{m.home_name} <b>{m.score||'–'}</b> {m.away_name}</Link>:e.title}</h3>{e.description&&<p>{e.description}</p>}<Items items={e.items}/></article>;})}</div>
  {!list.length&&(data.unlocked||!data.locked)&&<p>Aucune vidéo pour le moment.</p>}
 </div>;
}
