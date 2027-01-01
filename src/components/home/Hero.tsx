"use client";
import {DescriptionText} from '@/components/site/DescriptionText';

import Link from "next/link";
import { AnimatePresence,motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";



import {useEffect,useRef,useState,type CSSProperties,type MouseEvent} from 'react';
import type {SiteSettings,SiteBanner} from '@/lib/site';
import {resolveEffect,durationMs,bannerVideo,bannerTime} from '@/lib/bannerTransitions';
import {bannerLayers,focalPoint,pointerShift} from '@/lib/bannerDepth';
import {safeImage,safeLink} from '@/lib/sitePresentation';
const BRIDGE='/images/pont-avignon-coucher-soleil.jpg';
export function Hero({settings={},banners=[],teamCount=0,coachCount,wins,goals,coverPosition}:{settings?:SiteSettings;banners?:SiteBanner[];teamCount?:number;coachCount?:number;wins?:number;goals?:number;coverPosition?:string}) {
  const [index,setIndex]=useState(0);const [paused,setPaused]=useState(false);const [focused,setFocused]=useState(false);const [hovered,setHovered]=useState(false);
  const [mobileView,setMobileView]=useState(false),[ready,setReady]=useState(false),[ended,setEnded]=useState<number|null>(null),[saveData,setSaveData]=useState(false),[sound,setSound]=useState(false),[videoFailed,setVideoFailed]=useState(false),[playing,setPlaying]=useState(false);const videoRef=useRef<HTMLVideoElement>(null);
  const STATS=[{value:settings.statsOverrides?.teams??teamCount,label:'Équipes'},{value:settings.statsOverrides?.coaches??coachCount,label:'Coachs'},{value:settings.statsOverrides?.wins??wins,label:'Victoires'},{value:settings.statsOverrides?.goals??goals,label:'Buts marqués'},...(settings.statsMembers?[{value:settings.statsMembers,label:'Licenciés'}]:[]),...(settings.statsFounded?[{value:settings.statsFounded,label:'Fondé en'}]:[])];
  const banner=banners.length?banners[index%banners.length]:undefined;
  const prefersReducedMotion = useSafeReducedMotion();
  useEffect(()=>{const q=window.matchMedia('(max-width: 639px)');const sync=()=>{setMobileView(q.matches);setReady(true);setSaveData(Boolean((navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData));};sync();q.addEventListener('change',sync);return()=>q.removeEventListener('change',sync)},[]);
  const video=(ready&&!prefersReducedMotion&&!saveData&&!videoFailed)?bannerVideo(mobileView?banner?.mobile_video_url||banner?.video_url:banner?.video_url):'';
  const stopped=paused||focused||hovered||prefersReducedMotion;
  useEffect(()=>{setVideoFailed(false);setPlaying(false);setEnded(null);setSound(false)},[index,mobileView]);
  useEffect(()=>{const el=videoRef.current;if(!el)return;if(paused)el.pause();else el.play().catch(()=>setVideoFailed(true));},[video,paused]);
  useEffect(()=>{if(banners.length<2||stopped)return;if(ended===index){setIndex(i=>i+1);return;}if(video&&playing&&banner?.play_full!==false)return;const t=setTimeout(()=>setIndex(i=>i+1),bannerTime(banner,settings));return()=>clearTimeout(t)},[banners.length,index,banner?.duration,banner?.play_full,settings.heroSeconds,stopped,video,playing,ended]);
  // Fondu : l'ancienne image reste pleine dessous pendant que la nouvelle apparaît, deux versions d'un même décor se fondent sans baisse de lumière.
  const seconds=durationMs(banner,settings)/1000,effect=resolveEffect(banner,settings,index);const variants= {fade:{initial:{opacity:0},exit:{opacity:0}},slide:{initial:{x:'100%'},exit:{x:'-100%'}},vertical:{initial:{y:'100%'},exit:{y:'-100%'}},zoom:{initial:{scale:1.15,opacity:0},exit:{opacity:0}},crosszoom:{initial:{scale:.8,opacity:0},exit:{scale:1.2,opacity:0}},diagonal:{initial:{clipPath:'polygon(0 0,0 0,0 0)'},exit:{opacity:0}},blur:{initial:{filter:'blur(18px)',opacity:0},exit:{filter:'blur(12px)',opacity:0}},curtain:{initial:{clipPath:'inset(0 50%)'},exit:{opacity:0}}};const v=variants[effect as keyof typeof variants]||variants.fade;const target={opacity:1,x:0,y:0,scale:1,filter:'blur(0px)',clipPath:effect==='diagonal'?'polygon(0 0,200% 0,0 200%)':'inset(0 0)'};
  const leave={out:(hold:number)=>hold?{opacity:0,transition:{delay:hold,duration:.01}}:v.exit};
  const pos=banner?.position||coverPosition;const position=pos&&/^(center|top|bottom|left|right|(?:100|[0-9]{1,2})% (?:100|[0-9]{1,2})%)$/.test(pos)?pos:"center";const overlay=typeof banner?.overlay==='number'?Math.min(90,Math.max(0,banner.overlay))/100:undefined;
  const image=safeImage(banner?.image_url||settings.heroImage,BRIDGE);
  const chosen=banner?.mobile_image_url||settings.heroMobileImage;
  const mobile=chosen?safeImage(chosen):image===BRIDGE?'/images/pont-avignon-mobile.webp':'';
  // Relief : l'image de devant est au-dessus du voile, le fond et elle bougent en sens contraire avec la souris.
  // Le mouvement du fond est commun à toutes les bannières : d'une image à l'autre, le décor reste exactement à la même place.
  const layers=bannerLayers(banner),front=layers.length>0,room=banners.some(b=>bannerLayers(b).length>0);
  // Proportions du fond : elles disent quelle partie est coupée, pour garder les personnages au même endroit du décor.
  const [ratio,setRatio]=useState(16/9),[fx,fy]=focalPoint(position);
  useEffect(()=>{if(!front)return;let alive=true;const im=new window.Image();im.onload=()=>{if(alive&&im.naturalHeight)setRatio(im.naturalWidth/im.naturalHeight);};im.src=image;return()=>{alive=false;};},[front,image]);
  const follow=(e:MouseEvent<HTMLElement>)=>{if(!room||prefersReducedMotion)return;const el=e.currentTarget,box=el.getBoundingClientRect();el.style.setProperty('--ah-dx',pointerShift(e.clientX,box.left,box.width).toFixed(3));el.style.setProperty('--ah-dy',pointerShift(e.clientY,box.top,box.height).toFixed(3));};
  const initial = prefersReducedMotion ? undefined : { opacity: 0, y: 24 };
  const animate = prefersReducedMotion ? undefined : { opacity: 1, y: 0 };

  // Réserve : le texte des autres bannières est posé au même endroit, invisible, pour que la hauteur soit celle de la plus haute et ne bouge jamais.
  const copy=(b:SiteBanner|undefined,ghost=false)=>{const Title=ghost?'div':'h1';const main="rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover",second="rounded-full border border-white/30 px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-club-yellow hover:text-club-yellow";
    const label=<><i className="fa-regular fa-calendar" aria-hidden="true"/> {b?.button_label||settings.heroButtonText||"Nos matchs"}</>,project=<>Le projet club <span aria-hidden="true">→</span></>;
    return <div>
      <Title className="ah-home-hero-title font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-white mt-5">
        {b?.title|| (settings.title&&settings.title!=='Avignon Handball'?settings.title:null)||<>AVIGNON<br/><span className="text-club-yellow">HANDBALL</span></>}
      </Title>
      <p className="ah-home-hero-slogan font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase mt-4">
        {settings.slogan||"La Force d'un Clan"}
      </p>
      <p className="ah-home-hero-intro font-sans text-lg text-club-text mt-4 max-w-md leading-relaxed">
        <DescriptionText value={b?.subtitle||settings.publicIntro||"Du cœur du Vaucluse aux parquets de France, l’Avignon Handball cultive l’exigence, forme des générations de passionnés et fait vibrer toute une ville."}/>
      </p>
      <div className="ah-home-hero-actions flex flex-wrap gap-4 mt-8">
        {ghost?<a className={main}>{label}</a>:<Link href={safeLink(b?.link_url||settings.heroButtonHref,"/matchs")} className={main}>{label}</Link>}
        {ghost?<a className={second}>{project}</a>:<Link href="/projet-club" className={second}>{project}</Link>}
      </div>
    </div>;};

  return (
    <section className={`ah-home-hero relative overflow-hidden${room?' ah-hero-room':''}`} onMouseMove={follow} onMouseEnter={()=>setHovered(true)} onMouseLeave={e=>{setHovered(false);e.currentTarget.style.removeProperty('--ah-dx');e.currentTarget.style.removeProperty('--ah-dy');}} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
      <div className="absolute inset-0">
        <div className={room?"absolute inset-0 ah-hero-back":"absolute inset-0"}>
        <AnimatePresence initial={false} custom={effect==='fade'?seconds:0}><motion.div key={banner?.id||'fixed'} className="absolute inset-0" variants={leave} initial={prefersReducedMotion?false:v.initial} animate={target} exit={prefersReducedMotion?{opacity:0}:'out'} transition={{duration:prefersReducedMotion?0:seconds,ease:'easeInOut'}}>
        <picture>{mobile&&<source media="(max-width: 639px)" srcSet={mobile}/>}
          <img src={image} alt="" aria-hidden fetchPriority={index===0?'high':'auto'} className="absolute inset-0 h-full w-full object-cover" style={{objectPosition:position}}/>
        </picture>
        {video&&<video key={video} ref={videoRef} className="ah-hero-media" src={video} muted={!sound} playsInline autoPlay preload="metadata" loop={banners.length<2} onPlaying={()=>setPlaying(true)} onError={()=>setVideoFailed(true)} onEnded={()=>{if(banners.length>1&&banner?.play_full!==false)setEnded(index)}} style={{objectPosition:position}}/>}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/80 via-club-blue-darkest/45 to-transparent" style={overlay===undefined?undefined:{background:`linear-gradient(90deg,rgba(8,18,53,${overlay}),rgba(8,18,53,${overlay*.45}),transparent)`}}
        />
        </motion.div></AnimatePresence>
        </div>
        <AnimatePresence initial={false}>{front&&<motion.div key={banner?.id} aria-hidden className="ah-hero-front" initial={prefersReducedMotion?false:{opacity:0,y:60}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:prefersReducedMotion?0:.8,delay:prefersReducedMotion?0:.15,ease:[0.16,1,0.3,1]}}>
          <div className="ah-hero-scene" style={{'--r':Math.min(2.8872,ratio),'--fx':fx/100,'--fy':fy/100} as CSSProperties}>{layers.map((l,i)=><img key={i} src={l.src} alt="" className={`${l.alive?'is-alive':''}${l.auto?' is-auto':''}`} style={{'--x':`${l.x}%`,'--y':`${l.y}%`,'--size':`${l.size}%`,'--px':`${l.px}%`,'--py':`${l.py}%`,'--psize':`${l.psize}%`,'--depth':l.depth} as CSSProperties}/>)}</div>
        </motion.div>}</AnimatePresence>
        <div
          aria-hidden
          className="ah-home-hero-shade absolute inset-0 bg-gradient-to-t from-club-blue-darkest/60 via-transparent to-transparent"
        />
        {room&&<div aria-hidden className={`ah-hero-deep absolute inset-0${front?' is-on':''}`}/>}
      </div>

      <Container className="ah-home-hero-content relative">
        <motion.div
          key={settings.heroAnimateText===false?'fixed-text':banner?.id||'fixed-text'}
          initial={settings.heroAnimateText===false?false:initial}
          animate={animate}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="ah-home-hero-grid"
        >
          <div className="ah-home-hero-copy">
          <div className="ah-home-hero-stack">
            {copy(banner)}
            {banners.filter(b=>b!==banner).map(b=><div key={b.id} className="ah-home-hero-ghost" aria-hidden="true">{copy(b,true)}</div>)}
          </div>
          {(banners.length>1||video)&&<div className="flex gap-3 mt-4"><button disabled={banners.length<2} onClick={()=>setIndex(i=>i+banners.length-1)} aria-label="Bannière précédente" className="ah-round-control"><i className="fa-solid fa-chevron-left"/></button><button disabled={banners.length<2} onClick={()=>setIndex(i=>i+1)} aria-label="Bannière suivante" className="ah-round-control"><i className="fa-solid fa-chevron-right"/></button><button type="button" onClick={()=>setPaused(v=>!v)} className="ah-action ah-action-outline">{paused?"Reprendre":"Pause"}</button><span className="text-white" aria-live="off">{index%banners.length+1} / {banners.length}</span></div>}
          </div>
          {settings.showStats!==false&&<div className="ah-home-hero-figures"><p className="ah-home-season">SAISON {settings.season||`${new Date().getFullYear()-(new Date().getMonth()<6?1:0)}-${new Date().getFullYear()+(new Date().getMonth()<6?0:1)}`}</p><div className="ah-home-stats">{STATS.map(stat=><div key={stat.label}><strong>{stat.value??'—'}</strong><span>{stat.label}</span></div>)}</div></div>}
        </motion.div>
      </Container>

      {video&&<button type="button" className="ah-round-control ah-hero-video-toggle" aria-label={sound?'Couper le son':'Activer le son'} onClick={()=>setSound(v=>!v)}><i className={`fa-solid ${sound?'fa-volume-high':'fa-volume-xmark'}`}/></button>}
      {image===BRIDGE&&<p className="ah-home-hero-credit absolute right-3 rounded bg-club-blue-darkest/70 px-2 py-0.5 font-sans text-xs text-club-text-muted">
        Photo : Morin Gwendal (Wikimedia Commons, CC BY-SA 3.0)
      </p>}
    </section>
  );
}
