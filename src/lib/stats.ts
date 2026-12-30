'use client';
// Statistiques anonymes : des totaux, sans cookie et sans identifiant. Seule note gardée dans l'appareil : les dates de première et de dernière visite.
import {useEffect,useRef} from 'react';
import {botAgent,notCounted} from './pageMetrics';
import {placeOf,visitorOf} from './statsModel';
type Event={k:string;i:string;e:string;p?:string};
const queue:Event[]=[];
let done=new Set<string>(),timer:ReturnType<typeof setTimeout>|undefined;
/** `missing` : page introuvable, où l'indexation est toujours refusée. */
export function statsAllowed(missing=false){
 return typeof window!=='undefined'&&window.parent===window&&navigator.doNotTrack!=='1'&&!(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl&&!botAgent(navigator.userAgent)&&!notCounted()&&!new URLSearchParams(location.search).has('__studio')&&(missing||!document.querySelector('meta[name="robots"][content*="noindex"]'));
}
const send=(url:string,events:unknown[])=>{const body=JSON.stringify(events);if(!navigator.sendBeacon?.(url,new Blob([body],{type:'application/json'})))void fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'}).catch(()=>{})};
/** Parcours et confort de lecture : mis en attente, envoyés ensemble au plus tard après 10 secondes. */
const steps:Record<string,string>[]=[];
let stepsTimer:ReturnType<typeof setTimeout>|undefined;
export function flushExperience(){clearTimeout(stepsTimer);stepsTimer=undefined;while(steps.length)send('/api/experience',steps.splice(0,60))}
export function experience(event:Record<string,string>){steps.push(event);stepsTimer??=setTimeout(flushExperience,10000)}
export function flushStats(){
 clearTimeout(timer);timer=undefined;
 while(queue.length){
  send('/api/stats',queue.splice(0,80));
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
export function newStatsPage(){sendExposure();flushStats();done=new Set();}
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
/** Temps d'affichage des logos : une seule horloge par partenaire, même s'il est visible à deux endroits. */
const shown=new Map<string,{on:number;since:number;ms:number}>();
function look(id:string,on:boolean){
 const x=shown.get(id)||{on:0,since:0,ms:0},now=performance.now();
 if(x.on>0&&x.since)x.ms+=now-x.since;
 x.on=Math.max(0,x.on+(on?1:-1));x.since=x.on&&document.visibilityState==='visible'?now:0;shown.set(id,x);
}
/** En quittant la page ou l'onglet : secondes entières, 120 au plus par partenaire et par page. */
export function sendExposure(){
 const now=performance.now(),allowed=statsAllowed();
 for(const [id,x] of shown){
  const seconds=Math.min(120,Math.floor((x.ms+(x.since?now-x.since:0))/1000));
  if(allowed&&seconds>0)experience({k:'expo',i:id,n:String(seconds)});
  if(x.on){x.ms=0;x.since=document.visibilityState==='visible'?now:0}else shown.delete(id);
 }
}
/** Retour sur l'onglet : les logos encore à l'écran recomptent. */
export function resumeExposure(){for(const x of shown.values())if(x.on&&!x.since)x.since=performance.now()}
export function usePartnerSeen<T extends Element>(id:string|undefined,map:string|null=null){
 const ref=useSeen<T>(()=>{if(id)stat({k:'partner',i:id,e:'view',p:placeOf(location.pathname,map)})},!!id);
 useEffect(()=>{
  const el=ref.current;if(!el||!id||typeof IntersectionObserver==='undefined')return;
  let on=false;const set=(next:boolean)=>{if(on!==next){on=next;look(id,next)}};
  const observer=new IntersectionObserver(([e])=>set(e.isIntersecting&&e.intersectionRatio>=.5),{threshold:[0,.5]});
  observer.observe(el);return()=>{observer.disconnect();set(false)};
 },[id,ref]);
 return ref;
}
export type SiteForm='contact'|'liste-attente'|'taniere'|'photos-match';
/** Vu, commencé, envoyé, et dernier champ touché quand le formulaire est abandonné. À poser sur le formulaire : <form ref={form.ref} onInput={form.start}>. */
export function useFormStats(name:SiteForm,active=true){
 const ref=useSeen<HTMLFormElement>(()=>stat({k:'form',i:name,e:'view'}),active),last=useRef('');
 useEffect(()=>{
  // Le nom du champ seulement, jamais ce qui y est écrit.
  const quit=()=>{if(!last.current)return;if(statsAllowed())experience({k:'champ',f:name,q:last.current});last.current='';flushExperience()};
  window.addEventListener('pagehide',quit);return()=>{window.removeEventListener('pagehide',quit);quit()};
 },[name]);
 return {ref,start:(e?:{target:EventTarget|null})=>{
  const el=e?.target as HTMLInputElement|null,key=el?.dataset?.stat||el?.name||el?.id||(el?.type==='file'?'photo':el?.type==='checkbox'?'accord':el?.type)||'champ';
  last.current=key.replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40)||'champ';
  stat({k:'form',i:name,e:'view'});stat({k:'form',i:name,e:'start'});
 },sent:()=>{last.current='';stat({k:'form',i:name,e:'send'},false);flushStats()}};
}
