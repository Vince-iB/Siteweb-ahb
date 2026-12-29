"use client";
import {useState,type ReactNode} from "react";
import type {Partner} from "@/data/types";
import {Container} from '@/components/ui/Container';import {IvoryCard} from '@/components/ui/IvoryCard';import {ClearBand} from '@/components/ui/ClearBand';
import {Reveal} from "@/components/ui/Reveal";
import {PartnerLogo} from "@/components/partners/PartnerLogo";
import {InstitutionalPartners} from "@/components/partners/InstitutionalPartners";
import {groupPartners,categoryOf,partnerCategories} from "@/lib/partnerGroups";
import {normalizePartnerView,partnerViewUrl} from "@/lib/partnerViewModel";

export function PartnerDirectory({partners,initialView='tous',previewMap,fullMap}:{partners:Partner[];initialView?:string;previewMap:ReactNode;fullMap:ReactNode}){
 const categories=partnerCategories(partners);
 const {institutional,other}=groupPartners(partners);
 const [vue,setView]=useState(normalizePartnerView(initialView,categories));
 const selectView=(next:string)=>{
   setView(next);
   window.history.replaceState(null,'',partnerViewUrl(window.location.href,next));
 };
 const selected=categories.find(c=>c.id===vue);
 const visible=vue==='tous'?other:selected?other.filter(p=>categoryOf(p).id===selected.id):[];
 const logo=(partner:Partner,i:number)=><Reveal key={partner.id||partner.name} delay={Math.min(i*.04,.3)} className="min-w-0"><PartnerLogo partner={partner} className={'h-36 border border-club-gold/60 '+(categoryOf(partner).ranked?'ah-tier-'+(partner.tier||'standard'):'')}/></Reveal>;
 const tabs=[{id:'tous',label:'Tous nos partenaires'},...categories,{id:'carte',label:'Carte des partenaires'}];
 const rest=vue==='tous'||vue==='carte'||(selected&&selected.id!=='institutionnels');
 return <>
   <Container className="ah-premium-body"><IvoryCard><nav className="ah-partner-tabs ah-team-subtabs" aria-label="Filtrer les partenaires">
     {tabs.map(({id,label})=><button type="button" aria-pressed={vue===id} onClick={()=>selectView(id)} key={id}>{categories.find(c=>c.id===id)?.color&&<span className="ah-partner-category-dot" style={{backgroundColor:categories.find(c=>c.id===id)?.color}} aria-hidden="true"/>}{label}</button>)}
   </nav>
   {(vue==='tous'||vue==='institutionnels')&&<InstitutionalPartners partners={institutional}/>}</IvoryCard></Container>
   {rest&&<ClearBand dark>
   {vue==='tous'&&<div className="ah-partners-overview">
     <div className="ah-partners-map-tile">{previewMap}</div>
     <div className="ah-partners-directory-grid ah-partners-logo-mosaic">{visible.slice(0,8).map(logo)}</div>
   </div>}
   {(vue==='tous'||(selected&&selected.id!=='institutionnels'))&&<div className="ah-partners-directory-grid grid grid-cols-2 sm:grid-cols-4 gap-6">{(vue==='tous'?visible.slice(8):visible).map(logo)}{!partners.length&&<p>Aucun partenaire publié.</p>}</div>}
   {vue==='carte'&&fullMap}</ClearBand>}
 </>;
}
