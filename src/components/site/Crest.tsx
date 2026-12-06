"use client";
import {useState} from 'react';
export function Crest({url,name}:{url?:string;name:string}){return <CrestImage key={url||''} url={url} name={name}/>;}
function CrestImage({url,name}:{url?:string;name:string}){const [failed,setFailed]=useState(false);const valid=!!url&&(/^https:\/\//i.test(url)||/^\/(?!\/)/.test(url));return <img src={valid&&!failed?url:'/images/club-generique.svg'} alt={valid&&!failed?`Écusson ${name}`:`Écusson générique — ${name}`} className="w-12 h-12 sm:w-16 sm:h-16 object-contain mx-auto mb-2" loading="lazy" onError={()=>setFailed(true)}/>;}
