'use client';
import {useState} from 'react';
export default function TeamCalendar({id}){
 const [url,setUrl]=useState(''),[copied,setCopied]=useState(false);
 const path='/agenda/'+encodeURIComponent(id);
 return <details className="ah-season ah-agenda" onToggle={e=>{if(e.currentTarget.open)setUrl(new URL(path,location.origin).href)}}>
 <summary><i className="fa-regular fa-calendar-plus" aria-hidden="true"/> Ajouter les matchs à mon agenda</summary>
 <p>Un abonnement suit les changements de date et les reports. Le délai de mise à jour dépend de ton agenda. Les week-ends à confirmer restent libres.</p>
 {url&&<><div className="ah-options"><a href={url.replace(/^https?:/,'webcal:')}>M’abonner</a>
 <button onClick={async()=>{try{await navigator.clipboard.writeText(url);setCopied(true)}catch{setCopied(false)}}}>{copied?'Lien copié ✓':'Copier le lien'}</button>
 <a href={path}>Télécharger une fois (.ics)</a></div>
 <label>Adresse d’abonnement<input readOnly value={url} onFocus={e=>e.target.select()}/></label>
 <small>Dans Google Agenda sur ordinateur, ouvre Autres agendas → À partir de l’URL. Un fichier importé reste fixe. Évite de cumuler import et abonnement.</small>
 {location.hostname.endsWith('.vercel.app')&&<p>Version de test · Un agenda externe ne peut pas actualiser un lien protégé par une connexion Vercel.</p>}</>}
 </details>
}
