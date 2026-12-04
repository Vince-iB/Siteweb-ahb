"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";



import {useEffect,useState} from 'react';
import type {SiteSettings,SiteBanner} from '@/lib/site';
import {safeImage,safeLink} from '@/lib/sitePresentation';
export function Hero({settings={},banners=[],teamCount=0,coverPosition}:{settings?:SiteSettings;banners?:SiteBanner[];teamCount?:number;coverPosition?:string}) {
  const [index,setIndex]=useState(0);const [paused,setPaused]=useState(false);const [focused,setFocused]=useState(false);const [hovered,setHovered]=useState(false);
  const STATS=[...(settings.statsMembers?[{value:settings.statsMembers,label:'Licenciés'}]:[]),{value:String(teamCount),label:'Équipes'},...(settings.statsFounded?[{value:settings.statsFounded,label:'Fondé en'}]:[])];
  const banner=banners.length?banners[index%banners.length]:undefined;
  const prefersReducedMotion = useSafeReducedMotion();
  useEffect(()=>{if(banners.length<2||prefersReducedMotion||paused||focused||hovered)return;const t=setTimeout(()=>setIndex(i=>(i+1)%banners.length),Math.max(1,Math.min(60,Number(banner?.duration||settings.heroSeconds)||4))*1000);return()=>clearTimeout(t)},[banners.length,index,banner?.duration,settings.heroSeconds,prefersReducedMotion,paused,focused,hovered]);
  const pos=banner?.position||coverPosition;const position=pos&&/^(center|top|bottom|left|right|(?:100|[0-9]{1,2})% (?:100|[0-9]{1,2})%)$/.test(pos)?pos:"center";const overlay=typeof banner?.overlay==='number'?Math.min(90,Math.max(0,banner.overlay))/100:undefined;
  const image=safeImage(banner?.image_url||settings.heroImage,'/images/pont-avignon-coucher-soleil.jpg');
  const mobile=banner?.mobile_image_url||settings.heroMobileImage;
  const initial = prefersReducedMotion ? undefined : { opacity: 0, y: 24 };
  const animate = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section className="relative overflow-hidden" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className={`object-cover ${mobile?"hidden sm:block":""}`} style={{objectPosition:position}}
        />
        {mobile&&<Image src={safeImage(mobile)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:position}}/>}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/80 via-club-blue-darkest/45 to-transparent" style={overlay===undefined?undefined:{background:`linear-gradient(90deg,rgba(8,18,53,${overlay}),rgba(8,18,53,${overlay*.45}),transparent)`}}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest/60 via-transparent to-transparent"
        />
      </div>

      <Container className="relative py-24 sm:py-32 md:py-40">
        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Saison 2026 / 2027 · Avignon
          </span>
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-white mt-5">
            {banner?.title|| (settings.title&&settings.title!=='Avignon Handball'?settings.title:null)||<>AVIGNON<br/><span className="text-club-yellow">HANDBALL</span></>}
          </h1>
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase mt-4">
            {settings.slogan||"La Force d'un Clan"}
          </p>
          <p className="font-sans text-lg text-club-text mt-4 max-w-md leading-relaxed">
            {banner?.subtitle||settings.publicIntro||"Du cœur du Vaucluse aux parquets de France, l’Avignon Handball cultive l’exigence, forme des générations de passionnés et fait vibrer toute une ville."}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href={safeLink(banner?.link_url||settings.heroButtonHref,"/matchs")}
              className="rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
            >
              {banner?.button_label||settings.heroButtonText||"Nos matchs"}
            </Link>
            <Link
              href="/projet-club"
              className="rounded-full border border-white/30 px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-club-yellow hover:text-club-yellow"
            >
              Le projet club
            </Link>
          </div>

          {settings.showStats!==false&&<dl className="flex gap-8 mt-12">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-4xl text-club-yellow">{stat.value}</dd>
                <dd className="font-subtitle text-sm text-club-text-muted uppercase tracking-wide">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>}
          {banners.length>1&&<div className="flex gap-3 mt-4"><button onClick={()=>setIndex(i=>(i+banners.length-1)%banners.length)} aria-label="Bannière précédente" className="text-white">←</button><button onClick={()=>setIndex(i=>(i+1)%banners.length)} aria-label="Bannière suivante" className="text-white">→</button><button type="button" onClick={()=>setPaused(v=>!v)} className="text-white">{paused?"Reprendre":"Pause"}</button><span className="text-white" aria-live="off">{index%banners.length+1} / {banners.length}</span></div>}
        </motion.div>
      </Container>

      {image==="/images/pont-avignon-coucher-soleil.jpg"&&<p className="absolute bottom-2 right-3 rounded bg-club-blue-darkest/70 px-2 py-0.5 font-sans text-xs text-club-text-muted">
        Photo : Morin Gwendal (Wikimedia Commons, CC BY-SA 3.0)
      </p>}
    </section>
  );
}
