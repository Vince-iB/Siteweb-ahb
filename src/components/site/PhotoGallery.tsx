'use client';
import {useRef,useState} from 'react';
import {safeLink} from '@/lib/sitePresentation';
export type GalleryImage={url:string;alt?:string;caption?:string};
export function PhotoGallery({images,label='Galerie photos'}:{images:GalleryImage[];label?:string}){
 const photos=images.filter(i=>i&&safeLink(i.url,''));const [index,setIndex]=useState(0);const dialog=useRef<HTMLDialogElement>(null);const active=photos[index];
 function open(i:number){setIndex(i);dialog.current?.showModal();}
 function move(delta:number){setIndex(i=>(i+delta+photos.length)%photos.length);}
 if(!photos.length)return null;
 return <><div className="ah-photo-grid">{photos.map((p,i)=><figure key={`${p.url}-${i}`}><button type="button" className="ah-photo-thumb" onClick={()=>open(i)} aria-label={`Agrandir : ${p.alt||`photo ${i+1}`}`}><img src={safeLink(p.url,'')} alt={p.alt||`${label} — photo ${i+1}`} loading="lazy"/><span className="ah-photo-zoom"><i className="fa-solid fa-expand" aria-hidden="true"/></span></button>{p.caption&&<figcaption>{p.caption}</figcaption>}</figure>)}</div><dialog ref={dialog} className="ah-photo-dialog" aria-label={label} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}if(e.key==='ArrowRight'){e.preventDefault();move(1);}}}><div className="ah-photo-dialog-inner"><div className="ah-photo-toolbar"><span>{index+1} / {photos.length}</span><button type="button" onClick={()=>dialog.current?.close()} aria-label="Fermer la galerie" autoFocus><i className="fa-solid fa-xmark" aria-hidden="true"/></button></div>{active&&<img src={safeLink(active.url,'')} alt={active.alt||`${label} — photo ${index+1}`}/>}<div className="ah-photo-toolbar">{photos.length>1&&<button type="button" onClick={()=>move(-1)} aria-label="Photo précédente"><i className="fa-solid fa-chevron-left" aria-hidden="true"/></button>}<span>{active?.caption||''}</span>{photos.length>1&&<button type="button" onClick={()=>move(1)} aria-label="Photo suivante"><i className="fa-solid fa-chevron-right" aria-hidden="true"/></button>}</div></div></dialog></>;
}
