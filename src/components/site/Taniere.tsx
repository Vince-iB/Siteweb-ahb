'use client';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {ClearBand} from '@/components/ui/ClearBand';
import Link from 'next/link';
import {useEffect,useMemo,useRef,useState,type FormEvent} from 'react';
import {compressMatchPhoto} from '@/lib/compressMatchPhoto';
import {branches,choices,deposit,frames,frameWhen,photoCount,placement,timeline,when,FIRST_YEAR} from '@/lib/taniere.js';
import type {PageContent,TanierePhoto,TaniereEvent} from '@/lib/taniereData';
import {useFormStats} from '@/lib/stats';
import {initials,mandate,paws,START} from '@/lib/taniereHistoire.js';
import {SharePhoto} from './SharePhoto';
import {Patte} from './Patte';
import './taniere.css';
type Precision='year'|'day'|'about';
type Frame={id:string;event:string;year:number;title:string;photos:TanierePhoto[];cover:TanierePhoto;focus:string};
type Story=PageContent['recits'][number];
type Branch={key:string;frame:Frame|null;story:Story|null;children:Frame[]};
type Row={year:number;milestones:string[];frames:Frame[];gap:{from:number;to:number}|null};
const MAX_FILES=10;
const s=(n:number)=>n>1?'s':'';
// `into` : encadré choisi. Vide = nouvel encadré, avec un titre à écrire.
const empty={precision:'year' as Precision,year:'',date:'',into:'',title:'',anecdote:'',author:'',consent:false};
async function send(body:FormData){
 const r=await fetch('/api/taniere',{method:'POST',body});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {error?:string}|null)?.error||'Envoi impossible pour le moment.');
}
export function Taniere({milestones,photos,events,open,now,first,recits,videos,presidents,groupes}:{groupes:Record<string,string>;presidents:PageContent['presidents'];recits:PageContent['recits'];videos:PageContent['videos'];milestones:{year:string;text:string}[];photos:TanierePhoto[];events:TaniereEvent[];open:boolean;now:number;first?:string}){
 const rows=useMemo(()=>timeline(milestones,frames(photos,events),presidents.map(p=>p.from)) as Row[],[milestones,photos,events,presidents]);
 const steps=paws(rows,now),lit=steps.filter(p=>p.photos).length;
 const addRef=useRef<HTMLDialogElement>(null),viewRef=useRef<HTMLDialogElement>(null),fileRef=useRef<HTMLInputElement>(null);
 const [form,setForm]=useState(empty),[files,setFiles]=useState<File[]>([]),[trap,setTrap]=useState(''),[busy,setBusy]=useState(''),[error,setError]=useState(''),[sent,setSent]=useState('');
 const [shown,setShown]=useState<{frame:Frame;index:number}|null>(()=>{for(const r of rows)for(const frame of r.frames){const index=frame.photos.findIndex(p=>p.id===first);if(first&&index>=0)return {frame,index};}return null;}),[memory,setMemory]=useState({body:'',author:''}),[note,setNote]=useState('');
 const set=<K extends keyof typeof empty>(k:K,v:(typeof empty)[K])=>setForm(f=>({...f,[k]:v}));
 // Changer d'année remet le choix à zéro : les encadrés proposés ne sont plus les mêmes.
 const setDate=(v:Partial<typeof empty>)=>setForm(f=>({...f,...v,into:''}));
 const year=form.precision==='day'?Number(form.date.slice(0,4)):Number(form.year),known=choices(year,rows) as {frames:Frame[];ideas:string[]};
 const target=known.frames.find(f=>f.id===form.into),where=placement(year,rows,now,target);
 const photo=shown?.frame.photos[shown.index];
 // Arrivée par un lien partagé : la photo s'ouvre tout de suite.
 useEffect(()=>{const d=viewRef.current;if(first&&d&&!d.open&&d.childElementCount)d.showModal();},[first]);
 const touch=useRef<number|null>(null),many=(shown?.frame.photos.length||0)>1;
 function add(v:Partial<typeof empty>={}){setError('');setSent('');if(v.year)setForm(f=>({...f,precision:'year',into:'',...v}));viewRef.current?.close();addRef.current?.showModal();}
 function view(frame:Frame){setShown({frame,index:0});setNote('');setMemory({body:'',author:''});viewRef.current?.showModal();}
 function go(index:number){setShown(x=>x&&{...x,index:(index+x.frame.photos.length)%x.frame.photos.length});setNote('');}
 function pick(list:FileList|null){const all=[...(list||[])];setFiles(all.slice(0,MAX_FILES));setError(all.length>MAX_FILES?`${MAX_FILES} photos au maximum par envoi : les ${MAX_FILES} premières sont gardées.`:'');}
 const {ref:statsRef,start:statsStart,sent:statsSent}=useFormStats('taniere',!sent);
 async function submit(e:FormEvent){
  e.preventDefault();if(busy)return;setError('');
  const title=target?.title||form.title.trim(),total=files.length;let done=0;
  try{
   if(!total)throw Error('Choisissez au moins une photo.');
   deposit({...form,title,event:target?.event},now);
   for(const file of files){
    setBusy(total>1?`Envoi ${done+1} sur ${total}…`:'Envoi en cours…');
    const body=new FormData();
    // L'anecdote raconte l'ensemble : elle accompagne la première photo seulement.
    for(const [k,v] of Object.entries({precision:form.precision,year:form.year,date:form.date,title,event:target?.event||'',anecdote:done?'':form.anecdote,author:form.author,consent:'yes',site:trap}))body.set(k,v);
    body.set('file',await compressMatchPhoto(file),'photo.jpg');
    await send(body);done++;
   }
   statsSent();setSent(`Merci ! ${total>1?`Vos ${total} photos rejoindront`:'Votre photo rejoindra'} « ${title} » (${year}) dès que le club ${total>1?'les':'l’'}${total>1?' ':''}aura validée${s(total)}.`);
   setForm(empty);setFiles([]);if(fileRef.current)fileRef.current.value='';
  }catch(x){
   const m=x instanceof Error?x.message:'Envoi interrompu.';
   // Les photos déjà parties ne sont pas renvoyées.
   if(done){setFiles(f=>f.slice(done));set('anecdote','');if(fileRef.current)fileRef.current.value='';}
   setError(done?`${done} photo${s(done)} sur ${total} envoyée${s(done)}. ${m} Appuyez de nouveau pour envoyer la suite.`:m);
  }finally{setBusy('')}
 }
 async function share(e:FormEvent){
  e.preventDefault();if(busy||!photo||!memory.body.trim())return;setBusy('Envoi en cours…');setNote('');
  try{const body=new FormData();body.set('photo',photo.id);body.set('body',memory.body);body.set('author',memory.author);body.set('site',trap);await send(body);setMemory({body:'',author:''});setNote('Merci ! Votre souvenir apparaîtra après validation par le club.');}
  catch(x){setNote(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy('')}
 }
 // Une feuille de la branche : un encadré de photos, ou un récit.
  const leaf=(f:Frame)=>{const talks=f.photos.reduce((t,p)=>t+p.memories.length,0),many=f.photos.length;return <button type="button" key={f.id} className="ah-leaf" data-many={many>1||undefined} data-about={f.photos.every(p=>p.precision==='about')||undefined} onClick={()=>view(f)}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
     <span className="ah-leaf-photo"><img src={f.cover.image} alt="" loading="lazy" style={{objectPosition:f.focus}}/>{many>1&&<b>{many} photos</b>}</span><strong>{f.title}</strong><span>{frameWhen(f)}{many===1&&f.photos[0].author&&', par '+f.photos[0].author}</span>{talks>0&&<span>{talks} souvenir{s(talks)}</span>}</button>;};
  const tale=(x:Story)=><button type="button" key={x.key} className="ah-leaf" onClick={()=>window.dispatchEvent(new CustomEvent('ah-recit',{detail:x.key}))}><span className="ah-leaf-story" data-text={!!x.card||undefined}>{x.card||x.when}</span>{x.card!==x.title&&<strong>{x.title}</strong>}<span>Lire l’histoire</span></button>;
 return <section className="ah-taniere">
  <Container className="ah-premium-body"><IvoryCard id="annees"><div className="ah-den"><header>
  <p className="ah-den-count"><b>{lit}</b> {lit>1?'années ont':'année a'} retrouvé {lit>1?'leurs':'ses'} photos, sur {steps.length}</p>
  {open&&<button type="button" className="ah-action" onClick={()=>add()}>Ajouter des photos</button>}</header>
  <ol className="ah-paws" aria-label={`Les années du club depuis ${START}`}>{steps.map(p=><li key={p.year}>{p.state==='empty'&&!open?<span data-state="empty"><Patte/>{p.year}</span>:<button type="button" data-state={p.state} aria-label={`${p.year}, ${p.photos?`${p.photos} photo${s(p.photos)}`:p.state==='known'?'une histoire, pas encore de photo':'rien encore, ajouter une photo'}`} onClick={()=>p.state==='empty'?add({year:String(p.year)}):document.getElementById('annee-'+p.year)?.scrollIntoView({block:'start'})}><Patte/>{p.year}</button>}</li>)}</ol>
  <p className="ah-paws-key"><span data-state="photo"><Patte/>photo retrouvée</span><span data-state="known"><Patte/>histoire connue, photo cherchée</span><span data-state="empty"><Patte/>tout reste à raconter</span></p></div></IvoryCard></Container>
  <ClearBand>
  <ol className="ah-tree">{rows.map(r=>{const n=photoCount(r),told=recits.filter(x=>x.when===String(r.year)),seen=videos.filter(v=>v.year===r.year),chiefs=presidents.filter(p=>p.from===r.year),full=n+told.length+seen.length>0;return <li key={r.year}>
   {r.gap&&<div className="ah-tree-gap">{open?<button type="button" onClick={()=>add({year:String(Math.round((r.gap!.from+r.gap!.to)/2)),precision:'about'})}>Rien entre {r.gap.from} et {r.gap.to}. Une photo dort dans un carton ?</button>:<span aria-hidden="true"/>}</div>}
   <div className="ah-tree-year" id={'annee-'+r.year}><i aria-hidden="true"/>
   {chiefs.length>0&&<div className="ah-chiefs">{chiefs.map(p=><figure key={p.name}><span className="ah-chief" data-photo={!!p.photo||undefined}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {p.photo?<img src={p.photo} alt="" loading="lazy"/>:<b aria-hidden="true">{initials(p.name)}</b>}</span><figcaption><strong>{p.name}</strong><span>{p.role}</span><span>{mandate(p)}{p.check&&', à confirmer'}</span></figcaption></figure>)}</div>}
   <h2>{r.year}{n>0&&<small>{n} photo{s(n)}</small>}</h2>
   {r.milestones.map(m=><p key={m}>{m}</p>)}
   {!full&&open&&<button type="button" className="ah-tree-ask" onClick={()=>add({year:String(r.year)})}>On cherche des photos de {r.year}</button>}
   {full&&<div className="ah-branch"><svg viewBox="0 0 44 46" aria-hidden="true"><path d="M0 3C2 28 10 43 44 43"/></svg><div className="ah-branch-row" tabIndex={0} role="group" aria-label={'Souvenirs de '+r.year}>
    {(branches(r.frames,told,groupes) as Branch[]).map(b=>{const main=b.frame?leaf(b.frame):tale(b.story!);return b.children.length?<div key={b.key} className="ah-sprig" role="group" aria-label={(b.frame||b.story!).title}>{main}<div className="ah-twigs">{b.children.map(leaf)}</div></div>:main})}
    {seen.map(v=><a key={v.href} className="ah-leaf ah-leaf-video" href={v.href} target="_blank" rel="noopener noreferrer"><span className="ah-leaf-play" aria-hidden="true">▶</span><strong>{v.title}</strong><span>{v.detail}</span><span>Voir la vidéo</span></a>)}
    {open&&<button type="button" className="ah-leaf-add" onClick={()=>add({year:String(r.year)})}><b aria-hidden="true">+</b>{n?`J’ai aussi des photos de ${r.year}`:`On cherche des photos de ${r.year}`}</button>}
   </div></div>}</div>
  </li>})}</ol>
  <p className="ah-taniere-note">Vous êtes sur une photo et souhaitez son retrait ? <Link href="/contact">Écrivez au club</Link>, elle sera retirée.</p></ClearBand>
  <dialog ref={addRef} aria-labelledby="ah-add-title"><div className="ah-dialog"><div className="ah-dialog-top"><h2 id="ah-add-title">Ajouter des photos</h2><button type="button" onClick={()=>addRef.current?.close()} aria-label="Fermer">×</button></div>
  {sent?<><p role="status">{sent}</p><div className="ah-dialog-actions"><button type="button" className="ah-action" onClick={()=>setSent('')}>Ajouter d’autres photos</button></div></>:
  <form ref={statsRef} onInput={statsStart} onSubmit={submit} noValidate>
   <label htmlFor="t-photo">Vos photos <small>(jusqu’à {MAX_FILES} du même moment)</small></label><input ref={fileRef} id="t-photo" type="file" accept="image/*" multiple disabled={!!busy} onChange={e=>pick(e.target.files)}/>
   {files.length>0&&<p className="ah-small">{files.length} photo{s(files.length)} à envoyer</p>}
   <fieldset><legend>Vous connaissez la date ?</legend><div className="ah-seg">{([['year','L’année'],['day','Le jour exact'],['about','À peu près']] as const).map(([k,l])=><label key={k}><input type="radio" name="t-precision" checked={form.precision===k} onChange={()=>setDate({precision:k})}/><span>{l}</span></label>)}</div></fieldset>
   {form.precision==='day'?<><label htmlFor="t-date">Date</label><input id="t-date" type="date" min={FIRST_YEAR+'-01-01'} value={form.date} onChange={e=>setDate({date:e.target.value})}/></>:<><label htmlFor="t-year">{form.precision==='about'?'Vers quelle année ?':'Année'}</label><input id="t-year" type="number" inputMode="numeric" min={FIRST_YEAR} max={now} placeholder="Par exemple 2004" value={form.year} onChange={e=>setDate({year:e.target.value})}/></>}
   {known.frames.length+known.ideas.length>0&&<fieldset><legend>C’était à cette occasion ?</legend><div className="ah-into">
    {known.frames.map(f=><label key={f.id}><input type="radio" name="t-into" checked={form.into===f.id} onChange={()=>set('into',f.id)}/>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <span><img src={f.cover.image} alt="" style={{objectPosition:f.focus}}/><b>{f.title}<small>{f.photos.length} photo{s(f.photos.length)} déjà là</small></b></span></label>)}
    {known.ideas.map(t=><label key={t}><input type="radio" name="t-into" checked={form.into==='idea:'+t} onChange={()=>setForm(f=>({...f,into:'idea:'+t,title:t}))}/><span><b>{t}<small>Pas encore de photo</small></b></span></label>)}
    <label><input type="radio" name="t-into" checked={!form.into} onChange={()=>setForm(f=>({...f,into:'',title:f.into.startsWith('idea:')?'':f.title}))}/><span><b>Non, un autre souvenir</b></span></label>
   </div></fieldset>}
   {!form.into&&<><label htmlFor="t-title">Titre</label><input id="t-title" maxLength={60} placeholder="Un match, un stage, une soirée…" value={form.title} onChange={e=>set('title',e.target.value)}/></>}
   <p className="ah-where" aria-live="polite">{where||'Indiquez une date pour voir où vos photos se placeront.'}</p>
   <label htmlFor="t-anecdote">Que voit-on sur ces photos ? <small>(facultatif)</small></label><textarea id="t-anecdote" rows={3} maxLength={600} placeholder="Qui, où, quel match, et l’anecdote que personne ne connaît" value={form.anecdote} onChange={e=>set('anecdote',e.target.value)}/>
   <label htmlFor="t-author">Votre prénom <small>(facultatif, affiché avec les photos)</small></label><input id="t-author" maxLength={40} autoComplete="given-name" value={form.author} onChange={e=>set('author',e.target.value)}/>
   <div className="ah-trap" aria-hidden="true"><label htmlFor="t-site">Ne pas remplir</label><input id="t-site" tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></div>
   <label className="ah-consent"><input type="checkbox" checked={form.consent} onChange={e=>set('consent',e.target.checked)}/><span>J’ai le droit de partager ces photos et les personnes reconnaissables acceptent leur publication (les parents pour les mineurs). Aucune photo privée ou de vestiaire.</span></label>
   {error&&<p className="ah-error" role="alert">{error}</p>}
   <button className="ah-action" disabled={!!busy}>{busy||'Envoyer au club'}</button><p className="ah-small">Vos photos seront visibles après validation par le club.</p>
  </form>}</div></dialog>
  <dialog ref={viewRef} className="ah-lightbox" aria-labelledby="ah-view-title" onKeyDown={e=>{if(!many||!shown||(e.target as HTMLElement).matches('input,textarea'))return;if(e.key==='ArrowLeft')go(shown.index-1);if(e.key==='ArrowRight')go(shown.index+1);}}>{shown&&photo&&<>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <div className="ah-stage" onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0].clientX:null;}} onTouchEnd={e=>{const from=touch.current;touch.current=null;if(from===null||!many)return;const d=e.changedTouches[0].clientX-from;if(Math.abs(d)>50)go(shown.index+(d<0?1:-1));}}><img key={photo.id} className="ah-view" src={photo.image} alt={shown.frame.title} onLoad={e=>{e.currentTarget.style.maxWidth=Math.max(320,e.currentTarget.naturalWidth*2)+'px'}}/><button type="button" className="ah-close" onClick={()=>viewRef.current?.close()} aria-label="Fermer">×</button>{many&&<><button type="button" className="ah-prev" onClick={()=>go(shown.index-1)} aria-label="Photo précédente">‹</button><button type="button" className="ah-next" onClick={()=>go(shown.index+1)} aria-label="Photo suivante">›</button><span aria-live="polite">{shown.index+1} / {shown.frame.photos.length}</span></>}</div>
   <div className="ah-dialog"><div className="ah-caption"><div><h2 id="ah-view-title">{shown.frame.title}</h2><p className="ah-small">{when(photo)}{photo.author&&', par '+photo.author}</p></div><SharePhoto key={photo.id} id={photo.id} title={shown.frame.title} when={when(photo)}/></div>
   {photo.anecdote&&<p className="ah-story">{photo.anecdote}</p>}
   {photo.memories.length>0&&<ul>{photo.memories.map((m,i)=><li key={i}>{m.body}{m.author&&<small>{m.author}</small>}</li>)}</ul>}
   {open&&<div className="ah-join"><details key={photo.id}><summary>Moi aussi j’y étais</summary><form onSubmit={share}><label htmlFor="m-body">Un souvenir, un nom oublié, une date à corriger</label><textarea id="m-body" rows={2} maxLength={240} value={memory.body} onChange={e=>setMemory({...memory,body:e.target.value})}/><label htmlFor="m-author">Votre prénom <small>(facultatif)</small></label><input id="m-author" maxLength={40} value={memory.author} onChange={e=>setMemory({...memory,author:e.target.value})}/>
   <button className="ah-action" disabled={!!busy||!memory.body.trim()}>{busy||'Envoyer mon souvenir'}</button></form></details>
   {shown.frame.event&&<button type="button" onClick={()=>add({year:String(shown.frame.year),into:shown.frame.id})}>Ajouter mes photos</button>}</div>}{note&&<p role="status">{note}</p>}
  </div></>}</dialog>
 </section>;
}
