'use client';
import Link from 'next/link';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {draw,networkOf,NETWORKS,reply,ROLES,START,together,wallEntry} from '@/lib/taniereHistoire.js';
import type {PageContent,WallEntry} from '@/lib/taniereData';
import {Patte} from './Patte';
import './taniere-histoire.css';
const ICONS:Record<string,string>={Facebook:'fa-brands fa-facebook',Instagram:'fa-brands fa-instagram',LinkedIn:'fa-brands fa-linkedin'};
type Panel={topic:string;title:string;story?:PageContent['recits'][number];write:boolean};
async function send(body:Record<string,unknown>){
 const r=await fetch('/api/taniere/voix',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(!r.ok)throw Error(((await r.json().catch(()=>null)) as {error?:string}|null)?.error||'Envoi impossible pour le moment.');
 return r.json() as Promise<{key?:string}>;
}
export function TaniereHistoire({open,wall,content,now}:{open:boolean;wall:WallEntry[];content:PageContent;now:number}){
 const {textes,recits,enigmes,questions}=content,dialog=useRef<HTMLDialogElement>(null);
 const [panel,setPanel]=useState<Panel|null>(null),[text,setText]=useState({body:'',author:''}),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[done,setDone]=useState(false);
 function show(p:Panel){setPanel(p);setText({body:'',author:''});setError('');setDone(false);dialog.current?.showModal();dialog.current?.scrollTo(0,0);}
 // Une feuille de l'arbre ouvre son récit.
 useEffect(()=>{const read=(e:Event)=>{const r=recits.find(x=>x.key===(e as CustomEvent).detail);if(r)show({topic:r.key,title:r.title,story:r,write:false});};window.addEventListener('ah-recit',read);return()=>window.removeEventListener('ah-recit',read);},[recits]);
 async function answer(e:FormEvent){
  e.preventDefault();if(busy||!panel)return;setBusy(true);setError('');
  try{const v=reply({topic:panel.topic,...text});await send({kind:'reply',...v,site:trap});setDone(true);}
  catch(x){setError(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}
 }
 return <div className="ah-histoire">
  {textes.recits.show&&recits.length>0&&<section id="histoires"><h2>{textes.recits.title}</h2><p>{textes.recits.text}</p>
   <div className="ah-recits">{recits.map(r=><button type="button" key={r.key} onClick={()=>show({topic:r.key,title:r.title,story:r,write:false})}><b>{r.when}</b><span>{r.title}</span></button>)}</div></section>}
  {textes.enigmes.show&&enigmes.length>0&&<section id="avis-de-recherche" className="ah-enigmes"><h2>{textes.enigmes.title}</h2><p>{textes.enigmes.text}</p>
   <div>{enigmes.map(q=><article key={q.key}><h3>{q.title}</h3><p>{q.body}</p>{open?<button type="button" onClick={()=>show({topic:q.key,title:q.title,write:true})}>Je sais quelque chose</button>:<Link href="/contact">Écrire au club</Link>}</article>)}</div></section>}
  {textes.jeu.show&&questions.length>0&&<Quiz questions={questions} texte={textes.jeu}/>}
  {textes.mur.show&&(open||wall.length>0)&&<Wall open={open} wall={wall} now={now} texte={textes.mur}/>}
  <dialog ref={dialog} aria-labelledby="ah-histoire-title" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>{panel&&<div>
   <button type="button" className="ah-histoire-close" onClick={()=>dialog.current?.close()} aria-label="Fermer">×</button>
   {panel.story&&<p className="ah-histoire-when">{panel.story.when}{panel.story.check&&<small>à confirmer</small>}</p>}
   <h2 id="ah-histoire-title">{panel.title}</h2>
   {panel.story&&<>{panel.story.body.map(t=><p key={t}>{t}</p>)}{panel.story.source&&<p className="ah-histoire-small">Source : {panel.story.source}</p>}</>}
   {done?<p role="status" className="ah-histoire-ok">Merci ! Le club va lire votre message.</p>:panel.write?<form onSubmit={answer}>
    <label>Ce que vous savez<textarea rows={4} maxLength={1000} placeholder="Même deux mots nous aident" value={text.body} onChange={e=>setText({...text,body:e.target.value})}/></label>
    <label>Votre prénom <small>(facultatif)</small><input maxLength={40} autoComplete="given-name" value={text.author} onChange={e=>setText({...text,author:e.target.value})}/></label>
    <div className="ah-histoire-trap" aria-hidden="true"><label>Ne pas remplir<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label></div>
    {error&&<p role="alert" className="ah-histoire-error">{error}</p>}
    <button className="ah-action" disabled={busy}>{busy?'Envoi en cours…':'Envoyer au club'}</button><p className="ah-histoire-small">Seul le club lit votre message. Rien n’est publié sans relecture.</p></form>
    :open&&<button type="button" className="ah-action" onClick={()=>setPanel({...panel,write:true})}>J’ai un détail à ajouter</button>}
  </div>}</dialog>
 </div>;
}
function Quiz({questions,texte}:{questions:PageContent['questions'];texte:PageContent['textes']['jeu']}){
 const [game,setGame]=useState<PageContent['questions']>([]),[step,setStep]=useState(0),[score,setScore]=useState(0),[pick,setPick]=useState<number|null>(null);
 const start=()=>{setGame(draw(questions) as PageContent['questions']);setStep(0);setScore(0);setPick(null);};
 const q=game[step];
 return <section id="devinez" className="ah-quiz"><h2>{texte.title}</h2>
  {!game.length?<><p>{texte.text}</p><button type="button" className="ah-action" onClick={start}>Jouer</button></>
  :!q?<div aria-live="polite"><p className="ah-quiz-text">{score} sur {game.length}</p><p>{score>game.length*.6?'Mémoire de loup !':'La meute a encore des histoires à vous raconter.'}</p><button type="button" className="ah-action" onClick={start}>Rejouer</button></div>
  :<><p>Question {step+1} sur {game.length}</p><p className="ah-quiz-text">{q.text}</p>
   <div className="ah-quiz-options">{q.options.map(o=><button type="button" key={o} disabled={pick!==null} data-state={pick===null?undefined:o===q.year?'good':o===pick?'bad':'other'} onClick={()=>{setPick(o);if(o===q.year)setScore(n=>n+1);}}>{o}</button>)}</div>
   <div aria-live="polite">{pick!==null&&<><p><b>{pick===q.year?'Bien vu !':`Raté, c’était ${q.year}.`}</b> {q.after}</p><button type="button" className="ah-action" onClick={()=>{setStep(step+1);setPick(null);}}>{step<game.length-1?'Question suivante':'Mon score'}</button></>}</div></>}
 </section>;
}
function Wall({open,wall,now,texte}:{open:boolean;wall:WallEntry[];now:number;texte:PageContent['textes']['mur']}){
 const blank={name:'',role:ROLES[0],from:'',to:'',profiles:{} as Record<string,string>,agree:false},[form,setForm]=useState(blank),[me,setMe]=useState<WallEntry|null>(null),[key,setKey]=useState(''),[copied,setCopied]=useState(false),[leaving,setLeaving]=useState(''),[left,setLeft]=useState(''),[trap,setTrap]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 // Lien personnel : la personne arrive sur le mur avec sa clé et confirme le retrait.
 useEffect(()=>{const read=()=>{const k=new URLSearchParams(location.hash.slice(1)).get('retirer');if(k){setLeaving(k);setLeft('');document.getElementById('mur-des-anciens')?.scrollIntoView();}},t=setTimeout(read,300);window.addEventListener('hashchange',read);return()=>{clearTimeout(t);window.removeEventListener('hashchange',read)};},[]);
 async function leave(){if(busy)return;setBusy(true);try{await send({kind:'remove',key:leaving});history.replaceState(null,'',location.pathname);setLeft('C’est fait, votre patte est retirée.');}catch(x){setLeft(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}}
 const link=()=>`${location.origin}/taniere#retirer=${key}`;
 const set=(v:Partial<typeof blank>)=>setForm(f=>({...f,...v}));
 const tick=(n:string,on:boolean)=>setForm(f=>{const profiles={...f.profiles};if(on)profiles[n]='';else delete profiles[n];return {...f,profiles,agree:f.agree&&Object.keys(profiles).length>0}});
 const first=Math.min(START,...wall.map(p=>p.from),me?.from??START),at=(y:number)=>(y-first)/(now-first+1)*100;
 async function submit(e:FormEvent){
  e.preventDefault();if(busy)return;setBusy(true);setError('');
  try{const v=wallEntry(form,now) as WallEntry,r=await send({kind:'wall',...form,site:trap});setMe(v);setKey(r.key||'');setCopied(false);setForm(blank);}
  catch(x){setError(x instanceof Error?x.message:'Envoi interrompu.')}finally{setBusy(false)}
 }
 const with_=me?together(me,wall) as WallEntry[]:[];
 const line=(p:WallEntry,k:string,mine=false)=><li key={k} data-mine={mine||undefined}><span>{p.name} <small>{p.role}, {p.from===p.to?p.from:`${p.from} à ${p.to}`}</small>{(p.contacts||[]).filter(networkOf).map(c=><a key={c} href={c} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Retrouver ${p.name} sur ${networkOf(c)}`} title={networkOf(c)}><em className={ICONS[networkOf(c)]} aria-hidden="true"/></a>)}</span><i><b style={{left:at(p.from)+'%',width:at(p.to+1)-at(p.from)+'%'}}/></i></li>;
 return <section id="mur-des-anciens"><h2>{texte.title}</h2><p>{texte.text}</p>
  {leaving&&<div className="ah-mur-retrait" role="status">{left?<p>{left}</p>:<><p>Retirer votre patte du mur ? Votre prénom, vos années et vos profils seront effacés.</p><button type="button" className="ah-action" disabled={busy} onClick={leave}>Retirer ma patte</button></>}</div>}
  <div className="ah-mur">{open&&<form onSubmit={submit} noValidate>
   <label>Votre prénom<input maxLength={40} autoComplete="given-name" value={form.name} onChange={e=>set({name:e.target.value})}/></label>
   <div><label>Année<input type="number" inputMode="numeric" min={1950} max={now} placeholder="1996" value={form.from} onChange={e=>set({from:e.target.value})}/></label><label>À <small>(si plusieurs)</small><input type="number" inputMode="numeric" min={1950} max={now} placeholder="2003" value={form.to} onChange={e=>set({to:e.target.value})}/></label></div>
   <label>Vous étiez<select value={form.role} onChange={e=>set({role:e.target.value})}>{ROLES.map(r=><option key={r}>{r}</option>)}</select></label>
   <details className="ah-mur-plus" key={key}><summary>Être recontacté par les autres <small>(facultatif)</small></summary><fieldset className="ah-mur-reseaux"><legend className="sr-only">Vos réseaux</legend><div>{NETWORKS.map(n=><label key={n}><input type="checkbox" checked={n in form.profiles} onChange={e=>tick(n,e.target.checked)}/><span><em className={ICONS[n]} aria-hidden="true"/> {n}</span></label>)}</div>
    {NETWORKS.filter(n=>n in form.profiles).map(n=><label key={n}>{n==='Instagram'?'Votre nom Instagram':`Lien de votre profil ${n}`}<input maxLength={300} autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder={n==='Instagram'?'@prenom.nom':n==='Facebook'?'facebook.com/prenom.nom':'linkedin.com/in/prenom-nom'} value={form.profiles[n]} onChange={e=>set({profiles:{...form.profiles,[n]:e.target.value}})}/></label>)}
    {Object.keys(form.profiles).length>0&&<label className="ah-mur-accord"><input type="checkbox" checked={form.agree} onChange={e=>set({agree:e.target.checked})}/><span>J’ai 18 ans ou plus et j’accepte que ces profils soient visibles par tous sur le site.</span></label>}</fieldset></details>
   <div className="ah-histoire-trap" aria-hidden="true"><label>Ne pas remplir<input tabIndex={-1} autoComplete="off" value={trap} onChange={e=>setTrap(e.target.value)}/></label></div>
   {error&&<p role="alert" className="ah-histoire-error">{error}</p>}
   <button className="ah-action" disabled={busy}><Patte/>{busy?'Envoi en cours…':'Poser ma patte'}</button>
   <p className="ah-histoire-small">Visible après validation par le club. Vous recevrez ici un lien pour retirer votre patte quand vous voulez.</p></form>}
  <div aria-live="polite">{me&&<p className="ah-histoire-ok">{with_.length?`Vous étiez là en même temps que ${with_.map(p=>p.name).join(', ')}.`:'Vous êtes la première patte de cette période. Invitez vos coéquipiers !'} Le club va valider votre patte.</p>}
   {key&&<p className="ah-mur-cle">Gardez votre lien personnel : il sert à retirer votre patte. <button type="button" onClick={()=>navigator.clipboard.writeText(link()).then(()=>setCopied(true)).catch(()=>window.prompt('Copiez votre lien',link()))}>{copied?'Lien copié':'Copier mon lien'}</button></p>}
   <p className="ah-mur-axis"><span>{first}</span><span>{now}</span></p><ul>{me&&line(me,'moi',true)}{wall.map((p,i)=>line(p,String(i)))}</ul>{!me&&!wall.length&&<p>Le mur est encore vide. Posez la première patte !</p>}</div></div></section>;
}
