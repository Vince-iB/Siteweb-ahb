import Link from 'next/link';
import {safeEditorialUrl} from '@/lib/editorialModel';

export function PressCard({slug,title,date,image,source,excerpt,pages=0}:{slug:string;title:string;date:string;image?:string;source?:string;excerpt?:string;pages?:number}) {
 const cover=safeEditorialUrl(image);
 return <Link href={`/actualites/${encodeURIComponent(slug)}`} className="ah-press-card"><div className="ah-press-thumb">{cover&&pages>0?<img src={cover} alt={`Première page : ${title}`} loading="lazy"/>:<i className="fa-regular fa-newspaper" aria-hidden="true"/>}<span className="ah-press-tag"><i className="fa-regular fa-newspaper" aria-hidden="true"/> REVUE DE PRESSE</span>{pages>0&&<span className="ah-press-pages">{pages} page{pages>1?'s':''}</span>}</div><div className="ah-press-card-content"><small>{new Date(date).toLocaleDateString('fr-FR',{dateStyle:'long',timeZone:'Europe/Paris'})}{source&&` · ${source}`}</small><h3>{title}</h3>{excerpt&&<p>{excerpt}</p>}<span className="ah-press-read">Découvrir l’article <i className="fa-solid fa-arrow-right" aria-hidden="true"/></span></div></Link>;
}
