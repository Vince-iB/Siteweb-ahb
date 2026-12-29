"use client";
import type {ReactNode} from 'react';
import Image from 'next/image';
import {Container} from '@/components/ui/Container';
import {DescriptionText} from '@/components/site/DescriptionText';
import {cleanPosition} from '@/lib/visualPageModel';
import {safeImage} from '@/lib/sitePresentation';
import type {SitePage} from '@/lib/site';
import {StudioText,useVisualPage} from './VisualPage';
import {PageAnchors,type PageAnchor} from './PageAnchors';

/**
 * Bandeau commun à toutes les pages : photo, titre, une phrase, puis les liens vers les parties de la page.
 * Photo, titre et introduction de la Régie passent avant ceux du code.
 * `aside` : logo ou boutons à droite. `compact` : pages d'outils (calendrier, entraînements).
 */
export function PageBanner({eyebrow='Avignon Handball',title,plainTitle,intro,image,page:original,anchors=[],aside,compact=false}:{eyebrow?:ReactNode;title:ReactNode;plainTitle?:RegExp;intro?:ReactNode;image?:string;page?:SitePage;anchors?:PageAnchor[];aside?:ReactNode;compact?:boolean}){
 const page=useVisualPage(original),position={objectPosition:cleanPosition(page?.cover_position)};
 const custom=page?.title&&!plainTitle?.test(page.title)?page.title:null;
 const text=page?.intro?<DescriptionText value={page.intro}/>:intro;
 return <><section className={'ah-banner'+(compact?' ah-banner-compact':'')}>
  <Image src={safeImage(page?.cover_url,image)} alt="" fill priority sizes="100vw" className={'object-cover'+(page?.mobile_cover_url?' hidden sm:block':'')} style={position}/>
  {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={position}/>}
  <Container className="ah-banner-inner"><div className="ah-banner-copy">
   {!compact&&<p className="ah-banner-eyebrow">{eyebrow}</p>}
   <h1><StudioText id="hero" field="title">{custom||title}</StudioText></h1>
   {text&&<div className="ah-banner-intro"><StudioText id="hero" field="intro">{text}</StudioText></div>}
  </div>{aside&&<div className="ah-banner-aside">{aside}</div>}</Container>
 </section><PageAnchors anchors={anchors}/></>;
}
