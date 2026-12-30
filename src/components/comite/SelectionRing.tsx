'use client';
import {useState,type CSSProperties,type ReactNode} from 'react';
import {Icon} from '@/components/gallery/PhotoStage';
import {smallPhoto} from '@/lib/teamAlbums';
/** Bandeau : deux couronnes de photos en relief qui tournent en sens contraire. */
export function SelectionRing({rings,children}:{rings:string[][];children:ReactNode}){
 const [still,setStill]=useState(false),full=rings.some(r=>r.length);
 return <section className={'ah-ring'+(still?' is-still':'')}>
  {full&&<div className="ah-ring-scene" aria-hidden="true"><div className="ah-ring-space">{rings.map((ring,r)=><div key={r} className="ah-ring-turn" style={{'--n':ring.length} as CSSProperties}>{ring.map((url,i)=>
   /* eslint-disable-next-line @next/next/no-img-element */
   <span key={i} style={{'--i':i} as CSSProperties}><img src={smallPhoto(url)} alt=""/></span>)}</div>)}</div></div>}
  <div className="ah-ring-copy">{children}</div>
  {full&&<button type="button" className="ah-wall-pause" onClick={()=>setStill(!still)} aria-label={still?'Remettre les photos en mouvement':'Arrêter le mouvement des photos'}><Icon d={still?'M8 5l11 7-11 7z':'M9 5v14M15 5v14'}/></button>}
 </section>;
}
