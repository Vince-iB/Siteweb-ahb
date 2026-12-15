'use client';
import Link from 'next/link';
import {useState} from 'react';
import {safeEditorialUrl} from '@/lib/editorialModel';
import type {ReactNode} from 'react';

type Props={category:string;title:string;date:string;href:string;excerpt?:string;image?:string;imageKind?:'portrait'|'document'|'photo';subtitle?:ReactNode;byline?:string;question?:string;cta?:string;pages?:number};
const formatDate=(value:string)=>{const d=new Date(value);return Number.isNaN(+d)?'':new Intl.DateTimeFormat('fr-FR',{dateStyle:'long',timeZone:'Europe/Paris'}).format(d)};
export function EditorialCard({category,title,date,href,excerpt,image,imageKind='photo',subtitle,byline,question,cta='Lire l’article complet',pages}:Props){
 const cover=safeEditorialUrl(image),formatted=formatDate(date);
 const [failedImage,setFailedImage]=useState('');
 return <article className="ah-editorial-card">
  <header className="ah-editorial-card-head">
   <small className="ah-editorial-card-category">{category}</small>
   <div className="ah-editorial-card-heading">
    <div className="ah-editorial-card-heading-text"><h2 title={title}>{title}</h2>{subtitle&&<p className="ah-editorial-card-subtitle">{subtitle}</p>}</div>
    {cover&&failedImage!==cover&&<div className={'ah-editorial-card-thumb '+imageKind}><img src={cover} alt="" loading="lazy" onError={()=>setFailedImage(cover)}/></div>}
   </div>
   <div className="ah-editorial-card-meta">{byline&&<strong>{byline}</strong>}{formatted&&<time dateTime={date}>{formatted}</time>}{!!pages&&<span>{pages} page{pages>1?'s':''}</span>}</div>
  </header>
  <div className="ah-editorial-card-body">
   <div className="ah-editorial-card-extract">{question&&<h3>{question}</h3>}<p>{excerpt|| (imageKind==='document'?'Retrouvez la coupure de presse dans son intégralité.':'Retrouvez le contenu complet de cette actualité.')}</p></div>
   <Link href={href} className="ah-editorial-card-action" aria-label={cta+' : '+title}>{cta}<i className="fa-solid fa-chevron-right" aria-hidden="true"/></Link>
  </div>
 </article>;
}
