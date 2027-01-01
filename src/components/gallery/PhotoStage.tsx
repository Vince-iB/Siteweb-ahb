'use client';
import {useCallback,useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react';
import {clawFrames,fills,transitionAt} from '@/lib/photoTransitions';
import {photoSet,smallPhoto,type Photo} from '@/lib/teamAlbums';
export const calm=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
const TIME=4600;
/** Vitesse réglée dans la Régie, posée sur la page par `layout.tsx`. */
export const pace=()=>Number(getComputedStyle(document.documentElement).getPropertyValue('--pace'))||1;
function Slide({photo,turn,sizes}:{photo:Photo;turn:number;sizes:string}){
 const img=useRef<HTMLImageElement>(null),[fit,setFit]=useState(true);
 const measure=useCallback(()=>{const i=img.current,box=i?.closest('.ah-stage');if(i?.naturalWidth&&box)setFit(fills(i.naturalWidth/i.naturalHeight,box.clientWidth/box.clientHeight));},[]);
 useLayoutEffect(()=>{measure();window.addEventListener('resize',measure);return()=>window.removeEventListener('resize',measure);},[measure]);
 return <>{!fit&&<img className="ah-stage-back" src={smallPhoto(photo.url)} alt=""/>}
  <img ref={img} onLoad={measure} className={'ah-stage-photo '+(fit?'is-full':'is-whole')} data-drift={turn%4} src={photo.url} srcSet={photoSet(photo.url)} sizes={sizes} alt={photo.alt||''}/></>;
}
/** Diaporama : avance, recule, se met en pause, et ne change de photo qu'une fois la suivante chargée. `onEnd` : après la dernière. */
export function usePhotoShow(photos:Photo[],{start=0,playing=true,onEnd}:{start?:number;playing?:boolean;onEnd?:()=>void}={}){
 const [layers,setLayers]=useState([{id:0,index:start}]),[on,setOn]=useState(playing),ticket=useRef(0),index=layers.at(-1)!.index,id=layers.at(-1)!.id;
 const go=useCallback(async(to:number)=>{
  const next=((to%photos.length)+photos.length)%photos.length,mine=++ticket.current,p=photos[next];if(!p)return;
  const image=new Image();const set=photoSet(p.url);if(set){image.sizes='100vw';image.srcset=set;}image.src=p.url;await image.decode().catch(()=>{});
  if(mine===ticket.current)setLayers(l=>l.at(-1)!.index===next?l:[l.at(-1)!,{id:l.at(-1)!.id+1,index:next}]);
 },[photos]);
 const settle=useCallback((done:number)=>setLayers(l=>l.length>1&&l.at(-1)!.id===done?l.slice(-1):l),[]);
 useEffect(()=>{if(calm())queueMicrotask(()=>setOn(false));return()=>{ticket.current++;};},[]);
 return {layers,index,id,on,setOn,go,settle,onEnd};
}
export type Show=ReturnType<typeof usePhotoShow>;
export function PhotoStage({photos,show,sizes='100vw',children,className=''}:{photos:Photo[];show:Show;sizes?:string;children?:ReactNode;className?:string}){
 const {layers,index,id,on,go,settle,onEnd}=show,root=useRef<HTMLDivElement>(null),top=useRef<HTMLDivElement>(null),gold=useRef<HTMLDivElement>(null),[seen,setSeen]=useState(false),touch=useRef<{x:number;y:number}|null>(null);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>setSeen(e.isIntersecting),{threshold:.35});o.observe(root.current!);return()=>o.disconnect();},[]);
 useLayoutEffect(()=>{
  const el=top.current;if(!id||!el)return;
  const t=transitionAt(id),still=calm();
  if(!still)Object.assign(el.style,t.style||{});
  const main=el.animate(still?[{opacity:0},{opacity:1}]:t.frames,{duration:still?250:t.duration,easing:t.easing||'linear',fill:'both'});
  const edge=!still&&t.gold?gold.current?.animate(clawFrames(2.3),{duration:t.duration,fill:'both'}):undefined;
  main.onfinish=()=>{main.cancel();edge?.cancel();if(t.style)for(const k of Object.keys(t.style))el.style.removeProperty(k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()));settle(id);};
  return()=>{main.onfinish=null;main.cancel();edge?.cancel();};
 },[id,settle]);
 const runs=on&&seen&&(photos.length>1||!!onEnd);
 useEffect(()=>{
  if(!runs)return;
  const timer=setTimeout(()=>{if(document.hidden)return;if(index===photos.length-1&&onEnd)onEnd();else void go(index+1);},TIME*pace());
  return()=>clearTimeout(timer);
 },[runs,index,id,photos.length,go,onEnd]);
 return <div ref={root} className={'ah-stage '+className} data-running={runs||undefined} onTouchStart={e=>{touch.current=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}} onTouchEnd={e=>{const from=touch.current,to=e.changedTouches[0];touch.current=null;if(!from||!to||photos.length<2)return;const x=to.clientX-from.x;if(Math.abs(x)>40&&Math.abs(x)>1.4*Math.abs(to.clientY-from.y))void go(index+(x<0?1:-1));}}>
  {layers.map((l,i)=>{const last=i===layers.length-1;return <div key={l.id} ref={last?top:undefined} className="ah-stage-layer" style={{zIndex:last?3:1}} aria-hidden={!last}>{photos[l.index]&&<Slide photo={photos[l.index]} turn={l.id} sizes={sizes}/>}</div>;})}
  <div ref={gold} className="ah-stage-gold" aria-hidden="true"/>
  {children}
 </div>;
}
/** Barres de progression, une par photo tant qu'elles restent lisibles. */
export function ShowBars({count,index,id}:{count:number;index:number;id:number}){
 if(count<2)return null;
 const many=count>24;
 return <div className="ah-show-bars" aria-hidden="true">{many?<i><b style={{transform:`scaleX(${(index+1)/count})`}}/></i>:Array.from({length:count},(_,i)=><i key={i}>{i<index?<b/>:i===index?<b key={id} className="now"/>:null}</i>)}</div>;
}
export function ShowButtons({show,count}:{show:Show;count:number}){
 if(count<2)return null;
 return <div className="ah-show-buttons"><button type="button" onClick={()=>void show.go(show.index-1)} aria-label="Photo précédente"><Icon d="M15 5l-7 7 7 7"/></button><button type="button" onClick={()=>show.setOn(!show.on)} aria-label={show.on?'Mettre en pause':'Lancer le défilement'}><Icon d={show.on?'M9 5v14M15 5v14':'M8 5l11 7-11 7z'}/></button><button type="button" onClick={()=>void show.go(show.index+1)} aria-label="Photo suivante"><Icon d="M9 5l7 7-7 7"/></button></div>;
}
export const Icon=({d}:{d:string})=><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;
