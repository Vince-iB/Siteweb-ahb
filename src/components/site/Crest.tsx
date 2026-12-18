"use client";
import {useState} from 'react';
type CrestProps={url?:string|null;name:string;compact?:boolean;decorative?:boolean};
export function Crest({url,name,compact=false,decorative=false}:CrestProps){return <CrestImage key={url||''} url={url} name={name} compact={compact} decorative={decorative}/>;}
function CrestImage({url,name,compact,decorative}:CrestProps){const [failed,setFailed]=useState(false);const valid=!!url&&(/^https:\/\//i.test(url)||/^\/(?!\/)/.test(url));return <img src={valid&&!failed?url:'/images/club-generique.svg'} alt={decorative?'':valid&&!failed?`Écusson ${name}`:`Écusson générique — ${name}`} className={compact?'h-7 w-7 shrink-0 object-contain':'w-12 h-12 sm:w-16 sm:h-16 object-contain mx-auto mb-2'} loading="lazy" onError={()=>setFailed(true)}/>;}
