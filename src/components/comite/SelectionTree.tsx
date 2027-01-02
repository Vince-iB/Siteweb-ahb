'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {flushSync} from 'react-dom';
import Link from 'next/link';
import {FullShow} from '@/components/gallery/FullShow';
import {Container} from '@/components/ui/Container';
import {compressMatchPhoto} from '@/lib/compressMatchPhoto';
import {selectionReply,type generations,type Player} from '@/lib/comite.js';
import {initials} from '@/lib/taniereHistoire.js';
type Rows=ReturnType<typeof generations>;
const blank={name:'',side:'',born:'',more:'',author:'',consent:false};
async function post(url:string,body:FormData|string){
 const r=await fetch(url,{method:'POST',body,...(typeof body==='string'&&{headers:{'Content-Type':'application/json'}})});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {error?:string}|null)?.error||'Envoi impossible pour le moment.');
}
/** L'arbre des générations : filles à gauche, garçons à droite. Dessous, le formulaire qui aide à combler les trous. */
export function SelectionTree({rows,last,open}:{rows:Rows;last:number;open:boolean}){
 const tree=useRef<HTMLOListElement>(null),aid=useRef<HTMLElement>(null),first=useRef<HTMLInputElement>(null),fileRef=useRef<HTMLInputElement>(null);
 const [form,setForm]=useState(blank),[file,setFile]=useState<File|null>(null),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[done,setDone]=useState(''),[show,setShow]=useState<number|null>(null),[asked,setAsked]=useState(false);
 const album=rows.find(r=>!r.gap&&r.born===show);
 const set=(v:Partial<typeof blank>)=>setForm(f=>({...f,...v}));
 // La sève monte avec la lecture ; une branche s'ouvre quand elle arrive à l'écran et se retire quand on remonte.
 useEffect(()=>{
  const el=tree.current;if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  el.dataset.live='';let frame=0;
  const read=()=>{frame=0;const b=el.getBoundingClientRect();el.style.setProperty('--sap',String(Math.min(1,Math.max(0,(innerHeight*.62-b.top)/b.height))));};
  const onScroll=()=>{frame||=requestAnimationFrame(read);};
  const seen=new IntersectionObserver(es=>es.forEach(e=>{const li=e.target as HTMLElement;if(e.isIntersecting)li.dataset.seen='';else if(e.boundingClientRect.top>innerHeight/2)delete li.dataset.seen;}),{rootMargin:'0px 0px -18% 0px'});
  el.querySelectorAll('li').forEach(li=>seen.observe(li));read();addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
  return()=>{seen.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);};
 },[]);
 function help(born?:number,side=''){flushSync(()=>{setAsked(true);setDone('');setError('');set({born:born?String(born):'',side});});aid.current?.scrollIntoView({block:'start'});first.current?.focus({preventScroll:true});}
 async function submit(e:FormEvent){
  e.preventDefault();if(busy)return;setError('');
  try{
   const v=selectionReply({...form,born:Number(form.born)},last);
   if(file&&!form.consent)throw Error('Confirmez que vous pouvez partager cette photo.');
   setBusy(true);
   await post('/api/taniere/voix',JSON.stringify({kind:'reply',...v,site:trap}));
   const name=form.name.trim();let note=`Merci ! Le club va ajouter ${name} à l’arbre après vérification.`;
   // Le nom est déjà parti : une photo refusée ne doit pas le faire renvoyer.
   if(file)try{
    const body=new FormData();
    for(const [k,x] of Object.entries({precision:'about',year:String(Math.min(Number(form.born)+14,new Date().getFullYear())),title:`Sélection du Vaucluse : ${name}`.slice(0,60),anecdote:`Génération ${form.born}.`,author:form.author,consent:'yes',site:trap}))body.set(k,x);
    body.set('file',await compressMatchPhoto(file),'photo.jpg');await post('/api/taniere',body);
   }catch(x){note=`Merci, le nom de ${name} est bien arrivé. La photo, elle, n’est pas passée : ${x instanceof Error?x.message:'réessayez plus tard.'}`;}
   setDone(note);setForm(blank);setFile(null);if(fileRef.current)fileRef.current.value='';
  }catch(x){setError(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}
 }
 const ask=(born:number,side:'F'|'M')=>open?<button type="button" className="ah-pepite ah-pepite-ask" onClick={()=>help(born,side)}><span aria-hidden="true">?</span><strong>{side==='F'?'Quelle Louve':'Quel Loup'} ?</strong></button>:null;
 const who=(p:Player)=><figure key={p.key} className="ah-pepite" data-check={p.check||undefined}><span>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  {p.photo?<img src={p.photo} alt="" loading="lazy"/>:<b aria-hidden="true">{initials(p.name)}</b>}</span><figcaption><strong>{p.name}</strong>{p.note&&<small>{p.note}</small>}{p.check&&<small>à confirmer</small>}</figcaption></figure>;
 return <><section id="arbre" className="ah-gen"><Container>
  <h2>L’arbre <span>des générations</span></h2><p className="ah-gen-intro">Les plus jeunes en haut, puis on remonte le temps. Voici les jeunes d’Avignon que nous avons déjà retrouvés.</p>
  <p className="ah-gen-end">Au club, chacun a sa place. <Link href="/rejoindre">Venez jouer avec nous</Link></p>
  <p className="ah-gen-sides"><span>Les filles</span><span>Les garçons</span></p>
  <ol ref={tree} className="ah-gen-tree">{rows.map(r=>r.gap?<li key={'g'+r.gap.from} className="ah-gen-gap">{(()=>{const {from,to}=r.gap,text=from===to?`Génération ${from} : tout reste à retrouver`:`Générations ${to} ${to-from>1?'à':'et'} ${from} : tout reste à retrouver`;return open?<button type="button" onClick={()=>help(from===to?from:undefined)}>{text}<b>J’en connais un</b></button>:<p>{text}</p>;})()}</li>
   :<li key={r.born} className="ah-gen-year" data-now={r.now||undefined}>
    <div className="ah-gen-side" data-side="F" data-many={r.girls.length>1||undefined}>{r.girls.map(who)}{!r.girls.length&&ask(r.born,'F')}</div>
    <div className="ah-gen-knot"><h3><small>génération</small>{r.born}</h3><p><span>année </span>{r.year}</p></div>
    <div className="ah-gen-side" data-side="M" data-many={r.boys.length>1||undefined}>{r.boys.map(who)}{!r.boys.length&&ask(r.born,'M')}</div>
    {r.photos.length>0&&<button type="button" className="ah-gen-photos" onClick={()=>setShow(r.born)} aria-label={`Voir les photos de la génération ${r.born}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/></svg>{r.photos.length>1?`Voir les ${r.photos.length} photos`:'Voir la photo'}</button>}
    {r.facts.length>0&&<div className="ah-gen-facts">{r.facts.map(f=><p key={f}>{f}</p>)}</div>}
   </li>)}</ol>
 </Container></section>
 {album&&!album.gap&&<FullShow albums={[{name:`Génération ${album.born}`,photos:album.photos.map(p=>({url:p.url,caption:p.caption,alt:p.caption||`Sélection du Vaucluse, génération ${album.born}`}))}]} at={0} onClose={()=>setShow(null)}/>}
 <section id="aider" ref={aid} className="ah-aid"><Container><div className="ah-aid-head"><h2>Vous y étiez ?</h2><p>Un nom, une année, une photo : le club vérifie, puis l’ajoute à l’arbre.</p>{open&&!asked&&<button type="button" className="ah-action" onClick={()=>help()}>Ajouter un nom ou une photo</button>}{!open&&<Link href="/contact" className="ah-action">Écrire au club</Link>}</div>
  {open&&asked&&(done?<div role="status" className="ah-aid-done"><p>{done}</p><button type="button" className="ah-action" onClick={()=>setDone('')}>Ajouter quelqu’un d’autre</button></div>:
  <form onSubmit={submit} noValidate>
   <label className="ah-aid-wide">Prénom et nom du jeune<input ref={first} maxLength={80} value={form.name} onChange={e=>set({name:e.target.value})}/></label>
   <fieldset><legend>C’est</legend><div>{([['F','Une fille'],['M','Un garçon']] as const).map(([k,l])=><label key={k}><input type="radio" name="c-side" checked={form.side===k} onChange={()=>set({side:k})}/><span>{l}</span></label>)}</div></fieldset>
   <label>Génération <small>(année de naissance du groupe)</small><input type="number" inputMode="numeric" min={1960} max={last} placeholder="1997" value={form.born} onChange={e=>set({born:e.target.value})}/></label>
   <label className="ah-aid-wide">Un souvenir <small>(facultatif)</small><textarea rows={2} maxLength={600} placeholder="Le tournoi, le résultat, les copains" value={form.more} onChange={e=>set({more:e.target.value})}/></label>
   <label>Une photo <small>(facultatif)</small><input ref={fileRef} type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
   <label>Votre prénom <small>(facultatif)</small><input maxLength={40} autoComplete="given-name" value={form.author} onChange={e=>set({author:e.target.value})}/></label>
   {file&&<label className="ah-aid-wide ah-aid-ok"><input type="checkbox" checked={form.consent} onChange={e=>set({consent:e.target.checked})}/><span>J’ai le droit de partager cette photo et les personnes reconnaissables sont d’accord (les parents pour les mineurs).</span></label>}
   <div className="ah-aid-trap" aria-hidden="true"><label>Ne pas remplir<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label></div>
   {error&&<p role="alert" className="ah-aid-wide ah-aid-error">{error}</p>}
   <button className="ah-action ah-aid-wide" disabled={busy}>{busy?'Envoi en cours…':'Envoyer au club'}</button>
  </form>)}
  <p className="ah-aid-note"><Link href="/contact">Une erreur, un nom ou une photo à retirer ? Écrivez au club</Link></p></Container></section></>;
}
