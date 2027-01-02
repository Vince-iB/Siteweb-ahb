'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {weekendOpen} from '@/lib/weekendPhotos.js';
/** Lien discret du bas de page : seulement du samedi matin au lundi midi, et s'il y a des matchs. */
export function WeekendPhotosLink({always=false}:{always?:boolean}){
 const [show,setShow]=useState(false);
 useEffect(()=>{if(!always&&!weekendOpen())return;const stop=new AbortController();fetch('/api/photos-week-end',{signal:stop.signal}).then(r=>r.ok?r.json():null).then(d=>setShow(!!d?.open&&d.matches?.length>0)).catch(()=>{});return()=>stop.abort();},[always]);
 return show?<p className="mb-3 text-center font-subtitle text-sm"><Link href="/photos-du-week-end" className="inline-flex min-h-11 items-center gap-2 text-club-text hover:text-club-yellow"><i className="fa-solid fa-camera text-club-yellow" aria-hidden="true"/>Coachs, parents : envoyez la photo d’équipe du week-end</Link></p>:null;
}
