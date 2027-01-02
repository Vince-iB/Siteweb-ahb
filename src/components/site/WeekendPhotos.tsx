'use client';
import {useEffect,useRef,useState,type ChangeEvent} from 'react';
import Link from 'next/link';
import {compressMatchPhoto} from '@/lib/compressMatchPhoto';
import {matchWhen,weekendName} from '@/lib/weekendPhotos.js';
type Match={id:string;team_name:string;match_date:string;match_time?:string;home_name:string;away_name:string;home_logo?:string;away_logo?:string;images:string[];waiting:boolean};
type Data={open:boolean;trial?:boolean;matches:Match[]};
const read=async():Promise<Data>=>{const r=await fetch('/api/photos-week-end');if(!r.ok)throw Error();return r.json();};
export function WeekendPhotos(){
 const [data,setData]=useState<Data|null>(null),[failed,setFailed]=useState(false),[consent,setConsent]=useState(false),[busy,setBusy]=useState(''),[notes,setNotes]=useState<Record<string,{text:string;bad?:boolean}>>({});
 const picker=useRef<HTMLInputElement>(null),box=useRef<HTMLLabelElement>(null),target=useRef('');
 const load=()=>{setFailed(false);read().then(setData,()=>setFailed(true));};
 useEffect(()=>{let alive=true;read().then(d=>{if(alive)setData(d);},()=>{if(alive)setFailed(true);});return()=>{alive=false;};},[]);
 const note=(id:string,text:string,bad=false)=>setNotes(n=>({...n,[id]:{text,bad}}));
 const choose=(m:Match)=>{if(!consent){note(m.id,'Cochez d’abord la case en haut de la page.',true);box.current?.scrollIntoView({block:'center',behavior:'smooth'});return;}target.current=m.id;picker.current?.click();};
 async function send(e:ChangeEvent<HTMLInputElement>){
  const file=e.target.files?.[0],id=target.current;e.target.value='';if(!file||!id||busy)return;
  setBusy(id);note(id,'');
  try{
   const form=new FormData();form.set('match',id);form.set('consent','yes');form.set('file',await compressMatchPhoto(file),'photo.jpg');
   const r=await fetch('/api/photos-week-end',{method:'POST',body:form}).catch(()=>null);
   if(!r?.ok)throw Error((await r?.json().catch(()=>null))?.error||'La photo n’est pas partie. Vérifiez la connexion et réessayez.');
   setData(d=>d&&{...d,matches:d.matches.map(m=>m.id===id?{...m,waiting:true}:m)});note(id,'Merci ! La photo s’affichera ici dès que le club l’aura validée.');
  }catch(x){note(id,x instanceof Error?x.message:'Envoi impossible.',true);}finally{setBusy('');}
 }
 const matches=data?.matches||[],missing=matches.filter(m=>!m.images.length&&!m.waiting).length;
 return <section className="wkp"><header><p>Coachs et parents</p><h1>Photos du week-end</h1>{data?.open&&matches.length>0&&<p>Matchs du {weekendName(matches[0].match_date)}</p>}</header>
 {data?.trial&&<p className="wkp-trial">Version d’essai : voici le prochain week-end de matchs. Les photos choisies ne sont envoyées à personne.</p>}
 {failed?<p role="alert">Les matchs ne se chargent pas. <button type="button" onClick={load}>Réessayer</button></p>:!data?<p role="status">Chargement des matchs…</p>:!data.open?<p>Les envois sont ouverts chaque week-end, du samedi matin au lundi midi. À très vite !</p>:!matches.length?<p>Pas de match ce week-end.</p>:<>
 <label ref={box} className="wkp-consent"><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);setNotes({});}}/><span>Les personnes sur la photo, et les parents des mineurs, sont d’accord pour qu’elle soit publiée par le club.</span></label>
 <p role="status" className="wkp-count">{missing?`Il manque encore ${missing} photo${missing>1?'s':''}.`:'Toutes les photos sont arrivées. Merci !'}</p>
 <ul>{matches.map(m=>{const got=m.images.length>0||m.waiting,label=busy===m.id?'Envoi en cours…':got?'Envoyer une autre photo':'Envoyer la photo';return <li key={m.id}>
  <div className="wkp-match"><h2>{m.team_name||'Match'}</h2><p>{matchWhen(m)}</p>{([[m.home_logo,m.home_name],[m.away_logo,m.away_name]] as const).map(([logo,name],i)=><span key={i}>{logo?<img src={logo} alt="" loading="lazy"/>:<i/>}{name}</span>)}</div>
  <div className="wkp-side">{m.images.length>0?m.images.map(src=><a key={src} href={src} target="_blank" rel="noreferrer"><img src={src} alt={`Photo de l’équipe ${m.team_name}`} loading="lazy"/></a>):<div className={'wkp-empty'+(m.waiting?' ok':'')}><i className={'fa-solid '+(m.waiting?'fa-check':'fa-camera')} aria-hidden="true"/>{m.waiting?'Photo reçue, bientôt visible':'Pas encore de photo'}</div>}
   <button type="button" className={got?'other':''} disabled={!!busy} aria-label={`${label}, ${m.team_name}`} onClick={()=>choose(m)}>{label}</button></div>
  {notes[m.id]?.text&&<p role={notes[m.id].bad?'alert':'status'} className={'wkp-note'+(notes[m.id].bad?' bad':'')}>{notes[m.id].text}</p>}</li>;})}</ul>
 <p className="wkp-foot">Chaque photo est vérifiée par le club avant d’être visible. Pour en retirer une, <Link href="/contact">écrivez-nous</Link>.</p></>}
 <input ref={picker} type="file" accept="image/*" hidden onChange={send} aria-label="Photo d’équipe"/></section>;
}
