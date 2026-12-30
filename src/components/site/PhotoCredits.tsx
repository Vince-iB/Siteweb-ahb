"use client";
import {IvoryCard} from '@/components/ui/IvoryCard';
import {cleanPhotoCredits,normalizeLayout} from '@/lib/visualPageModel';
import {useVisualPage} from './VisualPage';

const LINKS=[['website','Site internet','fa-solid fa-globe'],['facebook_url','Facebook','fa-brands fa-facebook-f'],['instagram_url','Instagram','fa-brands fa-instagram'],['linkedin_url','LinkedIn','fa-brands fa-linkedin-in']] as const;

/** Crédits saisis dans la Régie (Site internet, Pages, Crédits photos). Le lien du bas de page mène ici. */
export function PhotoCredits(){
 const page=useVisualPage(),credits=cleanPhotoCredits(normalizeLayout(page?.layout,'mentions-legales').nativeContent.photoCredits);
 return <IvoryCard id="credits-photos" title="Crédits photos">
  {credits.length?<ul className="ah-credits">{credits.map((c,i)=><li key={i}>
   {c.comment&&<p>{c.comment}</p>}
   <h3><span>Merci à</span> {c.name}</h3>
   {LINKS.some(([key])=>c[key])&&<div>{LINKS.map(([key,label,icon])=>c[key]&&<a key={key} href={c[key]} target="_blank" rel="noopener noreferrer" aria-label={`${label} de ${c.name} (nouvel onglet)`}><i className={icon} aria-hidden="true"/>{label}</a>)}</div>}
  </li>)}</ul>:<p>Merci aux photographes qui partagent leurs images avec le club.</p>}
 </IvoryCard>;
}
