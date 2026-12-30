import Link from 'next/link';
import {safeImage} from '@/lib/sitePresentation';
const facts=[['fa-people-group','4 contre 4','dont un gardien, qui monte aussi en attaque'],['fa-star','2 points','pour un but spectaculaire ou un but du gardien'],['fa-stopwatch','2 manches','de 10 minutes, puis des tirs au but en cas d’égalité']] as const;
/** Présentation du Beach Handball. La photo est celle de l'activité dans la Régie, dès qu'il y en a une. */
export function BeachIntro({photo}:{photo?:string|null}){
 const src=safeImage(photo||undefined,'');
 return <div className="ah-beach"><div className={src?'ah-beach-top':undefined}><div>
  <h2 className="ah-ribbon">Le handball version sable</h2>
  <p>Du sable, du soleil et du jeu rapide. Au beach handball, on court peu, on saute beaucoup et on ose : roucoulettes, tirs à 360° et passes en l’air font partie du jeu.</p>
  <p>À Avignon, il se pratique d’avril à octobre, sur le terrain de sable du stade nautique. On y retrouve le plaisir du collectif, sans contact et dans la bonne humeur. Le club est labellisé <Link href="/labels">Beach Handball</Link> par la Fédération.</p></div>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  {src&&<img src={src} alt="Beach handball à Avignon"/>}</div>
  <ul>{facts.map(([icon,title,text])=><li key={title}><i className={'fa-solid '+icon} aria-hidden="true"/><strong>{title}</strong><span>{text}</span></li>)}</ul>
  <h2 className="ah-ribbon">Venir jouer</h2></div>;
}
