'use client';
import {useState,type CSSProperties,type ReactNode} from 'react';
import {FullShow} from '@/components/gallery/FullShow';
import {Icon} from '@/components/gallery/PhotoStage';
import {ringScale} from '@/lib/comite.js';
import {smallPhoto} from '@/lib/teamAlbums';
/** Bandeau : le logo du comité comme une planète, les photos tournent autour comme un anneau de Saturne. Une photo touchée s'ouvre en grand. */
export function SelectionRing({photos,turn,children}:{photos:{url:string;caption:string}[];turn:number;children:ReactNode}){
 const [still,setStill]=useState(false),[at,setAt]=useState<number|null>(null);
 return <section className={'ah-ring'+(still||at!==null?' is-still':'')} style={{'--n':photos.length||1,'--k':ringScale(photos.length),'--t':turn+'s'} as CSSProperties}>
  <div className="ah-ring-scene"><div className="ah-ring-space">
   <div className="ah-ring-planet">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/comite/logo-empile.png" width={486} height={570} alt="Logo du comité Vaucluse de handball"/></div>
   {photos.length>0&&<div className="ah-ring-tilt"><i/><div className="ah-ring-turn">{photos.map((p,i)=>
    <span key={p.url} style={{'--i':i} as CSSProperties}><button type="button" onClick={()=>setAt(i)} aria-label={`Agrandir la photo ${i+1}${p.caption?`, ${p.caption}`:''}`}>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src={smallPhoto(p.url)} alt=""/></button></span>)}</div></div>}
  </div></div>
  <div className="ah-ring-copy">{children}</div>
  {photos.length>0&&<button type="button" className="ah-wall-pause" onClick={()=>setStill(!still)} aria-label={still?'Remettre les photos en mouvement':'Arrêter le mouvement des photos'}><Icon d={still?'M8 5l11 7-11 7z':'M9 5v14M15 5v14'}/></button>}
  {at!==null&&<FullShow albums={[{name:'La sélection',photos}]} at={0} start={at} onClose={()=>setAt(null)}/>}
 </section>;
}
