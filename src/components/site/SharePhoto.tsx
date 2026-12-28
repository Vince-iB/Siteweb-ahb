'use client';
import {useState,useSyncExternalStore} from 'react';
const never=()=>()=>{};
/** Partage d'une photo : applis du téléphone, WhatsApp, Facebook ou lien à copier. Aucun service extérieur n'est chargé. */
export function SharePhoto({id,title,when}:{id:string;title:string;when:string}){
 const [note,setNote]=useState(''),native=useSyncExternalStore(never,()=>'share' in navigator&&matchMedia('(pointer:coarse)').matches,()=>false);
 const origin=useSyncExternalStore(never,()=>location.origin,()=>''),url=`${origin}/taniere/photo/${id}`,text=`${title} (${when}), dans La Tanière d’Avignon Handball. Tu te souviens ?`;
 async function copy(){try{await navigator.clipboard.writeText(url);setNote('Lien copié');}catch{setNote(url);}}
 return <div className="ah-share" role="group" aria-label="Partager cette photo">
  {native&&<button type="button" className="ah-share-main" onClick={()=>void navigator.share({title,text,url}).catch(()=>{})}><i className="fa-solid fa-share-nodes" aria-hidden="true"/> Partager</button>}
  <a href={'https://wa.me/?text='+encodeURIComponent(text+' '+url)} target="_blank" rel="noopener noreferrer" className={native?'':'ah-share-main'}><i className="fa-brands fa-whatsapp" aria-hidden="true"/> WhatsApp</a>
  {!native&&<a href={'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url)} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f" aria-hidden="true"/> Facebook</a>}
  <button type="button" onClick={()=>void copy()}><i className="fa-solid fa-link" aria-hidden="true"/> Copier le lien</button>
  <span role="status">{note}</span>
 </div>;
}
