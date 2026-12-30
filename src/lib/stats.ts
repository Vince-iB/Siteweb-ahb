'use client';
// Statistiques anonymes : des totaux, sans cookie et sans identifiant. Seule note gardée dans l'appareil : les dates de première et de dernière visite.
import {useEffect,useRef} from 'react';
import {botAgent} from './pageMetrics';
import {placeOf,visitorOf} from './statsModel';
type Event={k:string;i:string;e:string;p?:string};
const queue:Event[]=[];
let done=new Set<string>(),timer:ReturnType<typeof setTimeout>|undefined;
export function statsAllowed(){
 return typeof window!=='undefined'&&window.parent===window&&navigator.doNotTrack!=='1'&&!(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl&&!botAgent(navigator.userAgent)&&!new URLSearchParams(location.search).has('__studio')&&!document.querySelector('meta[name="robots"][content*="noindex"]');
}
export function flushStats(){
 clearTimeout(timer);timer=undefined;
 while(queue.length){
  const body=JSON.stringify(queue.splice(0,80));
  if(!navigator.sendBeacon?.('/api/stats',new Blob([body],{type:'application/json'})))void fetch('/api/stats',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'}).catch(()=>{});
 }
}
/** `once` : une seule fois par page affichée. */
export function stat(event:Event,once=true){
 if(!statsAllowed())return;
 const key=[event.k,event.i,event.e,event.p].join('|');
 if(once&&done.has(key))return;
 done.add(key);queue.push(event);
 timer??=setTimeout(flushStats,5000);
}
/** Visiteur différent : l'appareil dit seulement depuis combien de jours il n'était pas venu. Sans mémoire, il compte comme nouveau. */
export function statVisitor(){
 if(!statsAllowed())return;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris'}).format(new Date());
 let gap='nouveau';
 try{const seen=visitorOf(localStorage.getItem('ah-visite'),today);localStorage.setItem('ah-visite',seen.note);gap=seen.gap}catch{}
 if(gap)stat({k:'visitor',i:gap,e:'entry'});
}
/** Nouvelle page : on envoie ce qui attend et les comptes « une fois par page » repartent. */
export function newStatsPage(){flushStats();done=new Set();}
/** Compte un élément resté visible au moins une seconde, à moitié ou plus. */
function useSeen<T extends Element>(onSeen:()=>void,active:boolean){
 const ref=useRef<T>(null),seen=useRef(onSeen);
 useEffect(()=>{seen.current=onSeen});
 useEffect(()=>{
  const el=ref.current;if(!el||!active||typeof IntersectionObserver==='undefined')return;
  let wait:ReturnType<typeof setTimeout>|undefined;
  const observer=new IntersectionObserver(([entry])=>{
   clearTimeout(wait);
   // Un grand formulaire ne tient pas toujours dans l'écran : la moitié de l'écran suffit alors.
   const enough=entry.intersectionRatio>=.5||entry.intersectionRect.height>=window.innerHeight*.5;
   if(entry.isIntersecting&&enough)wait=setTimeout(()=>{if(document.visibilityState==='visible'){seen.current();observer.disconnect();}},1000);
  },{threshold:[0,.1,.25,.5,.75]});
  observer.observe(el);
  return()=>{clearTimeout(wait);observer.disconnect()};
 },[active]);
 return ref;
}
export function usePartnerSeen<T extends Element>(id:string|undefined,map:string|null=null){
 return useSeen<T>(()=>{if(id)stat({k:'partner',i:id,e:'view',p:placeOf(location.pathname,map)})},!!id);
}
export type SiteForm='contact'|'liste-attente'|'taniere'|'photos-match';
/** Vu, commencé, envoyé. À poser sur le formulaire : <form ref={form.ref} onInput={form.start}>. */
export function useFormStats(name:SiteForm,active=true){
 const ref=useSeen<HTMLFormElement>(()=>stat({k:'form',i:name,e:'view'}),active);
 return {ref,start:()=>{stat({k:'form',i:name,e:'view'});stat({k:'form',i:name,e:'start'})},sent:()=>{stat({k:'form',i:name,e:'send'},false);flushStats()}};
}
