'use client';
import {useState,type CSSProperties,type ReactNode} from 'react';
import {Icon} from '@/components/gallery/PhotoStage';
import {smallPhoto} from '@/lib/teamAlbums';
/** Bandeau : le logo du comité comme une planète, les photos tournent autour comme un anneau de Saturne. */
export function SelectionRing({photos,logo,children}:{photos:string[];logo?:string;children:ReactNode}){
 const [still,setStill]=useState(false);
 return <section className={'ah-ring'+(still?' is-still':'')}>
  <div className="ah-ring-scene"><div className="ah-ring-space" style={{'--n':photos.length||1} as CSSProperties}>
   <div className="ah-ring-planet">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {logo?<img src={logo} alt="Logo du comité Vaucluse de handball"/>:<b>Comité Vaucluse</b>}</div>
   {photos.length>0&&<div className="ah-ring-tilt" aria-hidden="true"><i/><div className="ah-ring-turn">{photos.map((url,i)=>
    <span key={i} style={{'--i':i} as CSSProperties}><span>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src={smallPhoto(url)} alt=""/></span></span>)}</div></div>}
  </div></div>
  <div className="ah-ring-copy">{children}</div>
  {photos.length>0&&<button type="button" className="ah-wall-pause" onClick={()=>setStill(!still)} aria-label={still?'Remettre les photos en mouvement':'Arrêter le mouvement des photos'}><Icon d={still?'M8 5l11 7-11 7z':'M9 5v14M15 5v14'}/></button>}
 </section>;
}
