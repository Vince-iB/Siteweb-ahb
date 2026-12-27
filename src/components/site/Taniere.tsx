'use client';
import Link from 'next/link';
import {useMemo,useRef,useState,type FormEvent} from 'react';
import {compressMatchPhoto} from '@/lib/compressMatchPhoto';
import {deposit,placement,timeline,when,FIRST_YEAR} from '@/lib/taniere.js';
import type {TanierePhoto} from '@/lib/taniereData';
import './taniere.css';
type Precision='year'|'day'|'about';
type Row={year:number;milestones:string[];photos:TanierePhoto[];cards:{year:number;city:string}[];gap:{from:number;to:number}|null};
const src=(p:TanierePhoto)=>'/api/taniere?photo='+p.id;
const s=(n:number)=>n>1?'s':'';
const empty={precision:'year' as Precision,year:'',date:'',title:'',anecdote:'',author:'',consent:false};
async function send(body:FormData){
 const r=await fetch('/api/taniere',{method:'POST',body});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {error?:string}|null)?.error||'Envoi impossible pour le moment.');
}
export function Taniere({milestones,photos,cards,open,now}:{milestones:{year:string;text:string}[];photos:TanierePhoto[];cards:{year:number;city:string}[];open:boolean;now:number}){
 const rows=useMemo(()=>timeline(milestones,photos,cards) as Row[],[milestones,photos,cards]);
 const decades=[...new Set(rows.map(r=>Math.floor(r.year/10)*10))];
 const addRef=useRef<HTMLDialogElement>(null),viewRef=useRef<HTMLDialogElement>(null),fileRef=useRef<HTMLInputElement>(null);
 const [form,setForm]=useState(empty),[file,setFile]=useState<File|null>(null),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[sent,setSent]=useState('');
 const [photo,setPhoto]=useState<TanierePhoto|null>(null),[memory,setMemory]=useState({body:'',author:''}),[note,setNote]=useState('');
 const set=<K extends keyof typeof empty>(k:K,v:(typeof empty)[K])=>setForm(f=>({...f,[k]:v}));
 const year=form.precision==='day'?Number(form.date.slice(0,4)):Number(form.year),where=placement(year,rows,now);
 function add(y?:number,precision:Precision='year'){setError('');setSent('');if(y)setForm(f=>({...f,year:String(y),precision}));addRef.current?.showModal();}
 function view(p:TanierePhoto){setPhoto(p);setNote('');setMemory({body:'',author:''});viewRef.current?.showModal();}
 async function submit(e:FormEvent){
  e.preventDefault();if(busy)return;setError('');
  try{
   if(!file)throw Error('Choisissez une photo.');
   deposit(form,now);setBusy(true);
   const body=new FormData();
   for(const [k,v] of Object.entries(form))body.set(k,k==='consent'?'yes':String(v));
   body.set('site',trap);body.set('file',await compressMatchPhoto(file),'photo.jpg');
   await send(body);
   setSent(`Merci ! Votre photo « ${form.title.trim()} » rejoindra la branche ${year} dès que le club l’aura validée.`);
   setForm(empty);setFile(null);if(fileRef.current)fileRef.current.value='';
  }catch(x){setError(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}
 }
 async function share(e:FormEvent){
  e.preventDefault();if(busy||!photo||!memory.body.trim())return;setBusy(true);setNote('');
  try{const body=new FormData();body.set('photo',photo.id);body.set('body',memory.body);body.set('author',memory.author);body.set('site',trap);await send(body);setMemory({body:'',author:''});setNote('Merci ! Votre souvenir apparaîtra après validation par le club.');}
  catch(x){setNote(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}
 }
 return <section className="ah-taniere">
  <header><div><h1>La Tanière, notre histoire en photos</h1><p>Chaque année du club fait pousser une branche, et chaque photo l’allonge.{open&&' Ouvrez une photo pour lire son histoire, ou ajoutez la vôtre.'}</p></div>
  {open&&<button type="button" className="ah-action" onClick={()=>add()}>Ajouter une photo</button>}</header>
  {decades.length>1&&<nav aria-label="Décennies">{decades.map(d=><a key={d} href={'#annee-'+rows.find(r=>r.year>=d)!.year}>Années {d}</a>)}</nav>}
  <ol className="ah-tree">{rows.map(r=><li key={r.year}>
   {r.gap&&<div className="ah-tree-gap">{open?<button type="button" onClick={()=>add(Math.round((r.gap!.from+r.gap!.to)/2),'about')}>Rien entre {r.gap.from} et {r.gap.to}. Une photo dort dans un carton ?</button>:<span aria-hidden="true"/>}</div>}
   <div className="ah-tree-year" id={'annee-'+r.year}><i aria-hidden="true"/><h2>{r.year}{r.photos.length>0&&<small>{r.photos.length} photo{s(r.photos.length)}</small>}</h2>
   {r.milestones.map(m=><p key={m}>{m}</p>)}
   {(open||r.photos.length+r.cards.length>0)&&<div className="ah-branch"><svg viewBox="0 0 44 46" aria-hidden="true"><path d="M0 3C2 28 10 43 44 43"/></svg><div className="ah-branch-row" tabIndex={0} role="group" aria-label={'Photos de '+r.year}>
    {r.photos.map(p=><button type="button" key={p.id} className="ah-leaf" data-about={p.precision==='about'||undefined} onClick={()=>view(p)}>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src={src(p)} alt="" loading="lazy"/><strong>{p.title}</strong><span>{when(p)}{p.author&&', par '+p.author}</span>{p.memories.length>0&&<span>{p.memories.length} souvenir{s(p.memories.length)}</span>}</button>)}
    {r.cards.map(c=><Link key={c.city} className="ah-leaf ah-leaf-card" href="/la-horde/grand-voyage">
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src="/images/wolf-standing.png" alt="" loading="lazy"/><strong>Carte postale de {c.city}</strong><span>La meute y est passée pendant son Grand Voyage.</span></Link>)}
    {open&&<button type="button" className="ah-leaf-add" onClick={()=>add(r.year)}><b aria-hidden="true">+</b>{r.photos.length?`J’ai aussi une photo de ${r.year}`:`On cherche une photo de ${r.year}`}</button>}
   </div></div>}</div>
  </li>)}</ol>
  <p className="ah-taniere-note">Vous êtes sur une photo et souhaitez son retrait ? <Link href="/contact">Écrivez au club</Link>, elle sera retirée.</p>
  <dialog ref={addRef} aria-labelledby="ah-add-title"><div className="ah-dialog"><div className="ah-dialog-top"><h2 id="ah-add-title">Ajouter une photo</h2><button type="button" onClick={()=>addRef.current?.close()} aria-label="Fermer">×</button></div>
  {sent?<><p role="status">{sent}</p><div className="ah-dialog-actions"><button type="button" className="ah-action" onClick={()=>setSent('')}>Ajouter une autre photo</button></div></>:
  <form onSubmit={submit} noValidate>
   <label htmlFor="t-photo">Votre photo</label><input ref={fileRef} id="t-photo" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/>
   <fieldset><legend>Vous connaissez la date ?</legend><div className="ah-seg">{([['year','L’année'],['day','Le jour exact'],['about','À peu près']] as const).map(([k,l])=><label key={k}><input type="radio" name="t-precision" checked={form.precision===k} onChange={()=>set('precision',k)}/><span>{l}</span></label>)}</div></fieldset>
   {form.precision==='day'?<><label htmlFor="t-date">Date</label><input id="t-date" type="date" min={FIRST_YEAR+'-01-01'} value={form.date} onChange={e=>set('date',e.target.value)}/></>:<><label htmlFor="t-year">{form.precision==='about'?'Vers quelle année ?':'Année'}</label><input id="t-year" type="number" inputMode="numeric" min={FIRST_YEAR} max={now} placeholder="Par exemple 2004" value={form.year} onChange={e=>set('year',e.target.value)}/></>}
   <p className="ah-where" aria-live="polite">{where||'Indiquez une date pour voir où votre photo se placera.'}</p>
   <label htmlFor="t-title">Titre</label><input id="t-title" maxLength={60} value={form.title} onChange={e=>set('title',e.target.value)}/>
   <label htmlFor="t-anecdote">L’anecdote <small>(facultatif)</small></label><textarea id="t-anecdote" rows={3} maxLength={600} placeholder="Ce qu’on ne voit pas sur la photo" value={form.anecdote} onChange={e=>set('anecdote',e.target.value)}/>
   <label htmlFor="t-author">Votre prénom <small>(facultatif, affiché avec la photo)</small></label><input id="t-author" maxLength={40} autoComplete="given-name" value={form.author} onChange={e=>set('author',e.target.value)}/>
   <div className="ah-trap" aria-hidden="true"><label htmlFor="t-site">Ne pas remplir</label><input id="t-site" tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></div>
   <label className="ah-consent"><input type="checkbox" checked={form.consent} onChange={e=>set('consent',e.target.checked)}/><span>J’ai le droit de partager cette photo et les personnes reconnaissables acceptent sa publication (les parents pour les mineurs). Aucune photo privée ou de vestiaire.</span></label>
   {error&&<p className="ah-error" role="alert">{error}</p>}
   <button className="ah-action" disabled={busy}>{busy?'Envoi en cours…':'Envoyer au club'}</button><p className="ah-small">Votre photo sera visible après validation par le club.</p>
  </form>}</div></dialog>
  <dialog ref={viewRef} aria-labelledby="ah-view-title">{photo&&<>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img className="ah-view" src={src(photo)} alt={photo.title}/><div className="ah-dialog"><div className="ah-dialog-top"><h2 id="ah-view-title">{photo.title}</h2><button type="button" onClick={()=>viewRef.current?.close()} aria-label="Fermer">×</button></div>
   <p className="ah-small">{when(photo)}{photo.author&&', par '+photo.author}</p>{photo.anecdote&&<p className="ah-story">{photo.anecdote}</p>}
   {photo.memories.length>0&&<ul>{photo.memories.map((m,i)=><li key={i}>{m.body}{m.author&&<small>{m.author}</small>}</li>)}</ul>}
   {open&&<form onSubmit={share}><h3>Moi aussi j’y étais</h3><label htmlFor="m-body">Un souvenir, un nom oublié, une date à corriger</label><textarea id="m-body" rows={2} maxLength={240} value={memory.body} onChange={e=>setMemory({...memory,body:e.target.value})}/><label htmlFor="m-author">Votre prénom <small>(facultatif)</small></label><input id="m-author" maxLength={40} value={memory.author} onChange={e=>setMemory({...memory,author:e.target.value})}/>
   <button className="ah-action" disabled={busy||!memory.body.trim()}>{busy?'Envoi en cours…':'Partager'}</button></form>}{note&&<p role="status">{note}</p>}
  </div></>}</dialog>
 </section>;
}
