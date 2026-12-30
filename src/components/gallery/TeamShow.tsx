'use client';
import {useEffect,useRef,useState} from 'react';
import {smallPhoto,type Photo} from '@/lib/teamAlbums';
import {FullShow} from './FullShow';
import {Icon,PhotoStage,ShowButtons,usePhotoShow} from './PhotoStage';
/** Page d'une équipe : grand écran qui défile seul, et la pellicule dessous pour choisir. */
export function TeamShow({photos,name}:{photos:Photo[];name:string}){
 const show=usePhotoShow(photos),[full,setFull]=useState(false),film=useRef<HTMLDivElement>(null),{index}=show;
 useEffect(()=>{const box=film.current,item=box?.children[index] as HTMLElement|undefined;if(item)box!.scrollTo({left:item.offsetLeft-box!.clientWidth/2+item.clientWidth/2,behavior:'smooth'});},[index]);
 const open=()=>{show.setOn(false);setFull(true);};
 return <div className="ah-team-show"><PhotoStage photos={photos} show={show} sizes="(max-width:1200px) 100vw, 1200px">
   <button type="button" className="ah-stage-open" onClick={open} aria-label="Ouvrir en plein écran"/>
   <button type="button" className="ah-stage-expand" onClick={open}><Icon d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/> Plein écran</button><ShowButtons show={show} count={photos.length}/>
  </PhotoStage>
  {photos.length>1&&<div ref={film} className="ah-film">{photos.map((p,i)=><button type="button" key={p.url} aria-label={`Photo ${i+1}`} aria-current={i===index||undefined} onClick={()=>void show.go(i)}><img src={smallPhoto(p.url)} alt="" loading="lazy"/></button>)}</div>}
  {full&&<FullShow albums={[{name,photos}]} at={0} start={index} onClose={()=>setFull(false)}/>}
 </div>;
}
