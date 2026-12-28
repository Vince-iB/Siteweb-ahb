"use client";
import {DescriptionText} from "./DescriptionText";
import {plainRichText} from "@/lib/richDescription";
import {useNativeContent} from './VisualPage';
import {PhotoGallery} from './PhotoGallery';
import type {ReactNode} from 'react';
export function ProjectHistory({rows:given=[],fallback}:{rows?:{year:string;text:string}[];fallback:{year:string;text:string}[]}){
 const data=useNativeContent();const rows:{year:string;text:string}[]=given.length?given:data.historyMilestones??fallback;
 const isRecord=(text:string)=>/\b(palmarès|champion(?:ne|nat)?s? de france|vice.champion|finale|demi.finale|quart|titre|coupe de france|accession|montée|division|nationale|podium|vainqueur|victoire)\b/i.test(text);
 return <div className="ah-history-chart"><div className="ah-history-labels"><h3>Histoire du club</h3><span aria-hidden="true"/><h3>Palmarès sportif</h3></div><ol>{rows.map((m,i)=>{const record=isRecord(plainRichText(m.text));return <li key={i} data-side={record?'record':'history'}><div className="ah-history-date">{m.year}</div><article><p><DescriptionText value={m.text}/></p></article></li>})}</ol></div>
}
export function ProjectGallery({fallback=[]}:{fallback?:string[]}){const data=useNativeContent();return <PhotoGallery images={(data.historyGallery??fallback).map((url:string)=>({url}))} label="Histoire du club"/>}
export function ProjectTechnical({children,fallback}:{children?:ReactNode;fallback?:{title:string;text:string}[]}){const data=useNativeContent();const rows:{title:string;text:string}[]|undefined=data.technicalSections??fallback;return rows===undefined?<>{children}</>:<div className="grid sm:grid-cols-2 gap-6 mt-10">{rows.map((t,i)=><article className="ah-project-block" key={i}><small>{String(i+1).padStart(2,'0')}</small><h3 className="font-display text-3xl">{t.title}</h3><p className="whitespace-pre-wrap mt-3"><DescriptionText value={t.text}/></p></article>)}</div>}
