'use client';
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {flushExperience,flushStats,newStatsPage,resumeExposure,sendExposure,stat,statVisitor} from '@/lib/stats';
import {linkKind,placeOf,sourceOf} from '@/lib/statsModel';

/** Arrivées sur le site et clics. Les partenaires sont repérés par data-stat-partner, la carte par data-stat-map (« restauration » quand elle est filtrée). */
export function StatsTracker(){
 const pathname=usePathname(),arrived=useRef(false),path=useRef('');
 useEffect(()=>{
  if(path.current&&path.current!==pathname)newStatsPage();
  path.current=pathname;
  if(arrived.current)return;
  arrived.current=true;
  const nav=performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
  if(nav&&nav.type!=='navigate')return;
  const source=sourceOf(document.referrer,location.host);
  if(source){stat({k:'visit',i:source,e:'entry'});statVisitor()}
 },[pathname]);
 useEffect(()=>{
  const click=(e:MouseEvent)=>{
   const link=(e.target as Element|null)?.closest?.('a[href]') as HTMLAnchorElement|null;
   if(!link)return;
   const kind=linkKind(link.href,location.host),partner=link.closest('[data-stat-partner]')?.getAttribute('data-stat-partner');
   if(partner){
    const p=placeOf(location.pathname,link.closest('[data-stat-map]')?.getAttribute('data-stat-map')??null);
    // « itinéraire » compte comme une prise de contact : le visiteur va chez le partenaire.
    if(kind)stat({k:'partner',i:partner,e:['telephone','email','itineraire'].includes(kind)?'contact':'site',p},false);
    else if(new URL(link.href).pathname.startsWith('/partenaires/'))stat({k:'partner',i:partner,e:'click',p},false);
   }else if(kind)stat({k:'link',i:kind,e:'click'},false);
   // Le visiteur quitte peut-être la page : on n'attend pas.
   if(kind)flushStats();
  };
  const quit=()=>{sendExposure();flushExperience();flushStats()};
  const leave=()=>{if(document.visibilityState==='hidden')quit();else resumeExposure()};
  document.addEventListener('click',click,true);document.addEventListener('visibilitychange',leave);window.addEventListener('pagehide',quit);
  return()=>{document.removeEventListener('click',click,true);document.removeEventListener('visibilitychange',leave);window.removeEventListener('pagehide',quit)};
 },[]);
 return null;
}
