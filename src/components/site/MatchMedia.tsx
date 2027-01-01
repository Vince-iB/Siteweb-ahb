'use client';
import {useState} from 'react';
import Link from 'next/link';
import {mediaHref,mediaLabel} from '@/lib/mediatheque';
import './mediatheque.css';
type Match={id:string;videos?:number;photos?:number;home_name:string;away_name:string};
/** Petite icône d'un match qui a une vidéo ou des photos ; rien du tout sinon. */
export const MediaIcon=({match:m}:{match:{videos?:number;photos?:number}})=>mediaLabel(m)?<span className="ah-media-icon" title={mediaLabel(m)}>{!!m.videos&&<i className="fa-solid fa-video" aria-hidden="true"/>}{!!m.photos&&<i className="fa-solid fa-camera" aria-hidden="true"/>}</span>:null;
/** La même icône, qui ouvre la médiathèque sur ce match. */
export const MediaLink=({match:m,text=false}:{match:Match;text?:boolean})=>mediaLabel(m)?<Link className={text?'ah-media-link':'ah-media-dot'} href={mediaHref(m.id)} prefetch={false} aria-label={`${mediaLabel(m)} dans la médiathèque : ${m.home_name} – ${m.away_name}`}><MediaIcon match={m}/>{text&&<span>{mediaLabel(m)} dans la médiathèque</span>}</Link>:null;
/** Mention discrète sous un match joué : le lien envoyé attend dans la Régie. */
export function MediaReport({match:m}:{match:Match}){
 const [open,setOpen]=useState(false),[url,setUrl]=useState(''),[title,setTitle]=useState(''),[site,setSite]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[sent,setSent]=useState(false);
 async function send(){if(busy||!url.trim())return;setBusy(true);setError('');
  try{const r=await fetch('/api/mediatheque/signaler',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({match:m.id,url,title,site})}),d=await r.json();if(!r.ok)throw Error(d.error);setSent(true);}
  catch(e){setError(e instanceof Error&&e.message?e.message:'L’envoi n’a pas fonctionné. Réessayez.');}finally{setBusy(false);}}
 if(sent)return <p className="ah-media-report" role="status">Merci ! Le club va regarder votre lien.</p>;
 if(!open)return <p className="ah-media-report">{m.videos?'Vous avez une autre vidéo de ce match ?':'Il existe une vidéo de ce match ?'} <button type="button" onClick={()=>setOpen(true)}>Signalez-la</button></p>;
 return <form className="ah-media-report-form" onSubmit={e=>{e.preventDefault();void send();}}><label><span>Lien de la vidéo ou des photos</span><input autoFocus inputMode="url" placeholder="Collez le lien ici" value={url} onChange={e=>setUrl(e.target.value)} maxLength={1000} required/></label><label><span>Précision (facultatif)</span><input placeholder="1re mi-temps" value={title} onChange={e=>setTitle(e.target.value)} maxLength={80}/></label><input className="ah-media-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={site} onChange={e=>setSite(e.target.value)}/><div><button disabled={busy}>{busy?'Envoi…':'Envoyer'}</button><button type="button" className="ah-media-secondary" onClick={()=>setOpen(false)}>Annuler</button></div>{error&&<p role="alert">{error}</p>}</form>;
}
