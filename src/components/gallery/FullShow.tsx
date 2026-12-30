'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import type {Photo} from '@/lib/teamAlbums';
import {Icon,PhotoStage,ShowBars,ShowButtons,calm,usePhotoShow} from './PhotoStage';
export type ShowAlbum={name:string;href?:string;photos:Photo[]};
function Playing({album,start,intro,onEnd,onClose}:{album:ShowAlbum;start:number;intro:boolean;onEnd?:()=>void;onClose:()=>void}){
 const show=usePhotoShow(album.photos,{start,playing:!calm(),onEnd}),{index,id,go,setOn}=show,n=album.photos.length;
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')void go(index+1);else if(e.key==='ArrowLeft')void go(index-1);else if(e.key===' '&&!(e.target as HTMLElement).closest?.('button,a'))setOn(v=>!v);else return;e.preventDefault();};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);},[go,index,setOn]);
 return <PhotoStage photos={album.photos} show={show} className="ah-stage-screen">
  <div className="ah-show-top"><ShowBars count={n} index={index} id={id}/><div><p><b>{album.name}</b><span>{index+1} / {n}</span></p>{album.href&&<Link href={album.href} onClick={onClose}>{album.href.startsWith('/galerie/')?'Voir la galerie':'Voir l’équipe'}</Link>}<button type="button" data-close onClick={onClose} aria-label="Fermer le diaporama"><Icon d="M5 5l14 14M19 5L5 19"/></button></div></div>
  {intro&&<p className="ah-show-title" aria-hidden="true">{album.name}</p>}
  <div className="ah-show-bottom"><span>{album.photos[index]?.caption}</span><ShowButtons show={show} count={n}/></div>
 </PhotoStage>;
}
/** Diaporama plein écran. Plusieurs albums : on passe au suivant tout seul, son nom s'affiche en grand. */
export function FullShow({albums,at,start=0,onClose}:{albums:ShowAlbum[];at:number;start?:number;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),[turn,setTurn]=useState(0),album=albums[(at+turn)%albums.length],next=()=>setTurn(t=>t+1);
 useEffect(()=>{const d=dialog.current;d?.showModal();d?.querySelector<HTMLElement>("[data-close]")?.focus({preventScroll:true});const before=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';return()=>{document.documentElement.style.overflow=before;d?.close();};},[]);
 return <dialog ref={dialog} className="ah-show" aria-label={`Diaporama ${album.name}`} onClose={onClose}><Playing key={turn} album={album} start={turn?0:start} intro={albums.length>1} onEnd={albums.length>1?next:undefined} onClose={onClose}/></dialog>;
}
