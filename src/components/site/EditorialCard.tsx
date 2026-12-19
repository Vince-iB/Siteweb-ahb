'use client';
import {DescriptionText} from '@/components/site/DescriptionText';
import Link from 'next/link';
import {useState} from 'react';
import {safeEditorialUrl} from '@/lib/editorialModel';
import type {ReactNode} from 'react';

type Props={category:string;title:string;date:string;href:string;excerpt?:string;image?:string;imageKind?:'portrait'|'document'|'photo';subtitle?:ReactNode;byline?:string;question?:string;cta?:string;pages?:number};
const formatDate=(value:string)=>{const d=new Date(value);return Number.isNaN(+d)?'':new Intl.DateTimeFormat('fr-FR',{dateStyle:'long',timeZone:'Europe/Paris'}).format(d)};
export function EditorialCard({category,title,date,href,excerpt,image,imageKind='photo',subtitle,byline,question,cta='Lire l’article complet',pages}:Props){
 const cover=safeEditorialUrl(image),formatted=formatDate(date);
 const [failedImage,setFailedImage]=useState('');
 return <article className="ah-editorial-card ah-editorial-v111">{formatted&&<time className="ah-editorial-date" dateTime={date}>{formatted}</time>}
  <header className="ah-editorial-card-head">
   <small className="ah-editorial-card-category">{category}</small>
   <div className="ah-editorial-card-heading">
    <div className="ah-editorial-card-heading-text"><h2 title={title}>{title}</h2>{subtitle&&<p className="ah-editorial-card-subtitle">{subtitle}</p>}</div>
    {imageKind!=='document'&&cover&&failedImage!==cover&&<div className={'ah-editorial-card-thumb '+imageKind}><img src={cover} alt="" loading="lazy" onError={()=>setFailedImage(cover)}/></div>}
   </div>
   <div className="ah-editorial-card-meta">{byline&&<strong>{byline}</strong>}{!!pages&&<span>{pages} page{pages>1?'s':''}</span>}</div>
  </header>
  <div className="ah-editorial-card-body">
   <div className="ah-editorial-card-extract">{imageKind==='document'&&cover&&failedImage!==cover?<img className="ah-editorial-document-preview" src={cover} alt="Aperçu de la coupure de presse" loading="lazy" onError={()=>setFailedImage(cover)}/>:<>{question&&<h3>{question}</h3>}{excerpt&&<p><DescriptionText value={excerpt}/></p>}</>}</div>
   <Link href={href} className="ah-editorial-card-action" aria-label={cta+' : '+title}>{cta}</Link>
  </div>
 </article>;
}
