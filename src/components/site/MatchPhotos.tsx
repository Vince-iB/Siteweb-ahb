'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useFormStats} from '@/lib/stats';
import {compressMatchPhoto} from '@/lib/compressMatchPhoto';
import {TeamShow} from '@/components/gallery/TeamShow';
import {PhotoGallery,type GalleryImage} from './PhotoGallery';
type Photo={id:string;match_id:string;image:string};
export function MatchPhotos({matchId,teamId,teamName,existingImages=[]}:{matchId?:string;teamId?:string;teamName?:string;existingImages?:GalleryImage[]}){
 const [images,setImages]=useState<Photo[]>([]),[open,setOpen]=useState(false),[form,setForm]=useState(false),[files,setFiles]=useState<File[]>([]),[code,setCode]=useState(''),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 useEffect(()=>{const controller=new AbortController();let active=true;
 const load=()=>fetch('/api/match-photos?'+(matchId?'match='+matchId:'team='+teamId),{signal:controller.signal,cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(active&&d){setImages(d.images||[]);setOpen(d.open)}}).catch(()=>{});
 load();const timer=matchId?window.setInterval(load,60000):undefined;
 return()=>{active=false;controller.abort();if(timer)clearInterval(timer)};
 },[matchId,teamId]);
 const {ref:statsRef,start:statsStart,sent:statsSent}=useFormStats('photos-match',form);
 async function send(){
  if(!matchId||!files.length||!consent||busy)return;setBusy(true);setMessage('');let sent=0;
  try{for(const file of files){const jpeg=await compressMatchPhoto(file);const r=await fetch('/api/match-photos',{method:'POST',headers:{'Content-Type':'image/jpeg','x-match-id':matchId,'x-photo-code':code.trim().toUpperCase(),'x-consent':'yes'},body:jpeg});if(!r.ok){const d=await r.json();throw new Error(d.error||'Envoi impossible.')}sent++;setMessage(sent+(sent>1?' photos transmises':' photo transmise')+' pour validation.');}
    statsSent();setFiles([]);setForm(false);setConsent(false);
  }catch(e){setFiles(files.slice(sent));setMessage((sent?sent+(sent>1?' photos transmises. ':' photo transmise. '):'')+(e instanceof Error?e.message:'Envoi interrompu.'))}
  finally{setBusy(false)}
 }
 const gallery=[...existingImages,...images.filter(p=>p.image).map(p=>({url:p.image,alt:'Photo de match'}))];
 if(!gallery.length&&!open&&!message)return null;
 return <section className={'ah-match-panel ah-collab-photos'+(matchId?'':' ah-team-photos')}>{matchId?<h2><i className="fa-solid fa-camera" aria-hidden="true"/> Les photos du match</h2>:<div className="ah-team-photos-head"><h2><i className="fa-solid fa-camera" aria-hidden="true"/> L’ÉQUIPE EN IMAGES</h2><Link href="/galerie">Toutes les équipes en photos</Link></div>}
 {gallery.length>0&&(matchId?<PhotoGallery images={gallery} label="Photos du match"/>:<TeamShow key={gallery.length} photos={gallery} name={teamName||'L’équipe'}/>)}
 {open&&matchId&&<><button className="ah-action" type="button" onClick={()=>setForm(!form)}>Partager mes photos</button>
 {form&&<form ref={statsRef} onInput={statsStart} onSubmit={e=>{e.preventDefault();void send()}}><p>Vos photos seront visibles uniquement après validation par le club.</p><label>Code transmis par votre équipe<input data-stat="code" value={code} onChange={e=>setCode(e.target.value)} maxLength={12} autoComplete="off" required/></label><label>Choisir jusqu’à 5 photos<input type="file" accept="image/*" multiple disabled={busy} onChange={e=>{setFiles(Array.from(e.target.files||[]).slice(0,5));e.target.value=''}}/></label><p>{files.length>1?files.length+' photos sélectionnées':files.length+' photo sélectionnée'}</p><label className="ah-photo-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} required/> Je dispose des autorisations nécessaires pour transmettre ces photos et permettre leur publication, notamment pour les mineurs. Aucune photo privée ou de vestiaire.</label><button className="ah-action" type="submit" disabled={busy||!files.length||!consent||!code}> {busy?'Envoi en cours…':'Envoyer au club'}</button></form>}</>}
 {message&&<p role="status">{message}</p>}
 </section>
}
