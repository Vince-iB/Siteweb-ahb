"use client";
import {DescriptionText} from "./DescriptionText";
import {plainRichText} from "@/lib/richDescription";
import {useNativeContent} from './VisualPage';
import {PhotoGallery} from './PhotoGallery';
import Link from 'next/link';
import {projectPillars} from '@/data/projectPillars';
export function ProjectHistory({rows:given=[],fallback}:{rows?:{year:string;text:string}[];fallback:{year:string;text:string}[]}){
 const data=useNativeContent();const rows:{year:string;text:string}[]=given.length?given:data.historyMilestones??fallback;
 const isRecord=(text:string)=>/\b(palmarès|champion(?:ne|nat)?s? de france|vice.champion|finale|demi.finale|quart|titre|coupe de (?:france|provence)|accession|montée|division|nationale|podium|vainqueur|victoire)\b/i.test(text);
 return <ol className="ah-history-path">{rows.map((m,i)=>{const record=isRecord(plainRichText(m.text));return <li key={i} data-side={record?'record':'history'}><span><i className={'fa-solid '+(record?'fa-trophy':'fa-paw')} aria-hidden="true"/>{record?'Palmarès':'Histoire'}</span><strong>{m.year}</strong><p><DescriptionText value={m.text}/></p></li>})}</ol>
}
export function ProjectGallery({fallback=[]}:{fallback?:string[]}){const data=useNativeContent();return <PhotoGallery images={(data.historyGallery??fallback).map((url:string)=>({url}))} label="Histoire du club"/>}
/** Les blocs de la Régie d'abord, puis ceux que le club n'y a pas encore écrits. */
export function ProjectTechnical({fallback=[]}:{fallback?:{title:string;text:string}[]}){
 const data=useNativeContent(),own:{title:string;text:string}[]=data.technicalSections??fallback,same=(t:string)=>plainRichText(t).trim().toLocaleLowerCase('fr');
 const rows=[...own.map((t,k)=>({...t,...(projectPillars.find(p=>same(p.title)===same(t.title))||{icon:k%2?'fa-route':'fa-seedling',href:'',link:''}),title:t.title,text:t.text})),...projectPillars.filter(p=>!own.some(t=>same(t.title)===same(p.title)))];
 return <div className="ah-project-pillars">{rows.map((t,i)=><article key={i}><i className={'fa-solid '+t.icon} aria-hidden="true"/><h3>{t.title}</h3><p className="whitespace-pre-wrap"><DescriptionText value={t.text}/></p>{t.href&&<Link href={t.href}>{t.link} <span aria-hidden="true">→</span></Link>}</article>)}</div>;
}
