'use client';
import Link from 'next/link';
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {Container} from '@/components/ui/Container';
import {photoSet,type Photo} from '@/lib/teamAlbums';
import {Icon,calm,pace} from './PhotoStage';
/** Accueil : carrousel en relief, une photo par équipe, renouvelé chaque jour, ou les photos choisies dans la Régie. Rien ne s'affiche avant trois photos. */
export function HomeGallery({photos}:{photos:(Photo&{team:string})[]}){
 const n=photos.length,[at,setAt]=useState(0),[on,setOn]=useState(true),[seen,setSeen]=useState(false),box=useRef<HTMLElement>(null),from=useRef<number|null>(null),moved=useRef(false);
 useEffect(()=>{if(calm())queueMicrotask(()=>setOn(false));if(!box.current)return;const o=new IntersectionObserver(([e])=>setSeen(e.isIntersecting),{threshold:.3});o.observe(box.current);return()=>o.disconnect();},[]);
 useEffect(()=>{if(!on||!seen||n<3)return;const t=setTimeout(()=>{if(!document.hidden)setAt(a=>a+1);},3200*pace());return()=>clearTimeout(t);},[on,seen,at,n]);
 if(n<3)return null;
 const turn=(d:number)=>setAt(a=>a+d);
 return <section ref={box} className="ah-relief" aria-labelledby="home-gallery"><Container className="ah-relief-head"><h2 id="home-gallery">La Meute <span>en images</span></h2><Link href="/galerie">Toute la galerie</Link></Container>
  <div className="ah-relief-scene" onPointerDown={e=>{from.current=e.clientX;moved.current=false;}} onPointerUp={e=>{if(from.current===null)return;const x=e.clientX-from.current;from.current=null;if(Math.abs(x)>40){moved.current=true;turn(x<0?1:-1);}}} onPointerCancel={()=>{from.current=null;}}>
   {photos.map((p,i)=>{const raw=(((i-at)%n)+n)%n,place=raw>n/2?raw-n:raw,far=Math.abs(place);return <Link key={p.url} href="/galerie" draggable={false} data-center={!place||undefined} tabIndex={place?-1:0} aria-hidden={!!place} style={{'--p':place,'--side':Math.sign(place),'--far':far,zIndex:20-far,visibility:far>3?'hidden':undefined} as CSSProperties} onClick={e=>{if(moved.current){e.preventDefault();moved.current=false;}else if(place){e.preventDefault();turn(place);}}}><img src={p.url} srcSet={photoSet(p.url)} sizes="(max-width:700px) 80vw, 640px" alt={p.alt||p.team} loading="lazy" draggable={false}/><span>{p.team}</span></Link>;})}
  </div>
  <div className="ah-show-buttons"><button type="button" onClick={()=>turn(-1)} aria-label="Photo précédente"><Icon d="M15 5l-7 7 7 7"/></button><button type="button" onClick={()=>setOn(!on)} aria-label={on?'Mettre en pause':'Lancer le défilement'}><Icon d={on?'M9 5v14M15 5v14':'M8 5l11 7-11 7z'}/></button><button type="button" onClick={()=>turn(1)} aria-label="Photo suivante"><Icon d="M9 5l7 7-7 7"/></button></div></section>;
}
