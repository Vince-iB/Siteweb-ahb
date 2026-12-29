"use client";
import type {SitePage} from '@/lib/site';
import {PageBanner} from './PageBanner';
import type {PageAnchor} from './PageAnchors';
/** Bandeau des pages sans photo propre. */
export function SectionHero({title,subtitle,...rest}:{title:string;subtitle?:string;image?:string;page?:SitePage;compact?:boolean;anchors?:PageAnchor[]}){return <PageBanner title={title} intro={subtitle} {...rest}/>;}
