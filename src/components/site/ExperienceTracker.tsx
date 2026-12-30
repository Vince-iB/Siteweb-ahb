'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname,useSearchParams} from 'next/navigation';
import {campaign,depthBucket,timeBucket,vital} from '@/lib/experienceModel';
import {EXCLUDED,metricsPath} from '@/lib/pageMetrics';
import {experience,flushExperience,statsAllowed} from '@/lib/stats';
import {sourceOf} from '@/lib/statsModel';

type Page={key:string;since:number;active:number;bottom:number;height:number;hard:boolean;annoyed:boolean;broken:boolean;sent:boolean};
type Entry=PerformanceEntry&{hadRecentInput?:boolean;value?:number;interactionId?:number};
const device=()=>window.matchMedia('(max-width: 767px)').matches?'mobile':'desktop';
const reach=()=>window.scrollY+window.innerHeight;
/** Un clic sur ces éléments peut se répéter sans agacement. */
const LIVELY='a,button,input,select,textarea,label,summary,canvas,svg,video,iframe,[role=button],[role=slider],[tabindex],[draggable=true],.leaflet-container';

/** Enchaînement des pages, temps de lecture, lenteurs et éléments qui ne réagissent pas. Des tranches seulement, envoyées en quittant la page. */
export function ExperienceTracker(){
 const pathname=usePathname(),params=useSearchParams(),mode=params.get('mode')||'',choice=params.get('compter');
 const page=useRef<Page|null>(null),entered=useRef(false),vitals=useRef({v:0,i:0,s:0}),leaveRef=useRef<()=>void>(()=>{}),[note,setNote]=useState('');
 // Lien « ne pas compter cet appareil » : page Confidentialité et tableau de bord de la Régie.
 useEffect(()=>{
  if(choice!=='non'&&choice!=='oui')return;
  let text='Ton navigateur n’a pas pu garder ce choix.';
  try{if(choice==='non')localStorage.setItem(EXCLUDED,'1');else localStorage.removeItem(EXCLUDED);text=choice==='non'?'C’est noté : cet appareil n’est plus compté dans les statistiques.':'Cet appareil est de nouveau compté dans les statistiques.'}catch{}
  const show=setTimeout(()=>setNote(text),0),hide=setTimeout(()=>setNote(''),7000);
  return()=>{clearTimeout(show);clearTimeout(hide)};
 },[choice]);
 useEffect(()=>{
  const watch=(type:string,each:(e:Entry)=>void,extra={})=>{try{const o=new PerformanceObserver(l=>l.getEntries().forEach(e=>each(e as Entry)));o.observe({type,buffered:true,...extra} as PerformanceObserverInit);return()=>o.disconnect()}catch{return()=>{}}};
  // Le chargement ne se mesure que sur la première page ouverte.
  const first=()=>!page.current||page.current.hard;
  const stops=[watch('largest-contentful-paint',e=>{if(first())vitals.current.v=e.startTime}),watch('layout-shift',e=>{if(first()&&!e.hadRecentInput)vitals.current.s+=e.value||0}),watch('event',e=>{if(first()&&e.interactionId)vitals.current.i=Math.max(vitals.current.i,e.duration)},{durationThreshold:40})];
  return()=>stops.forEach(f=>f());
 },[]);
 useEffect(()=>{
  const pause=()=>{const p=page.current;if(p?.since){p.active+=performance.now()-p.since;p.since=0}};
  const leave=()=>{
   const p=page.current;if(!p||p.sent)return;
   pause();p.sent=true;
   const add=(m:string)=>experience({k:'page',p:p.key,m,d:device()});
   if(p.active>=1000){add(timeBucket(p.active));add(depthBucket(p.bottom/Math.max(1,p.height)))}
   if(p.annoyed)add('agace');if(p.broken)add('erreur');
   if(p.hard){const v=vitals.current;if(v.v)add(vital('v',v.v));if(v.i)add(vital('i',v.i));if(v.v)add(vital('s',v.s))}
  };
  leaveRef.current=leave;
  const visible=()=>{if(document.visibilityState==='hidden'){leave();flushExperience()}else if(page.current&&!page.current.since)page.current.since=performance.now()};
  const bye=()=>{leave();flushExperience()};
  const scroll=()=>{const p=page.current;if(p&&!p.sent){p.bottom=Math.max(p.bottom,reach());p.height=document.documentElement.scrollHeight}};
  let taps:{x:number;y:number;t:number}[]=[];
  const click=(e:MouseEvent)=>{
   if((e.target as Element|null)?.closest?.(LIVELY)){taps=[];return}
   taps=[...taps.filter(p=>e.timeStamp-p.t<1000&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<30),{x:e.clientX,y:e.clientY,t:e.timeStamp}];
   if(taps.length>=3&&page.current)page.current.annoyed=true;
  };
  const fault=(e:ErrorEvent)=>{if(page.current&&e.filename?.startsWith(location.origin))page.current.broken=true};
  document.addEventListener('visibilitychange',visible);window.addEventListener('pagehide',bye);window.addEventListener('scroll',scroll,{passive:true});document.addEventListener('click',click,true);window.addEventListener('error',fault);
  return()=>{document.removeEventListener('visibilitychange',visible);window.removeEventListener('pagehide',bye);window.removeEventListener('scroll',scroll);document.removeEventListener('click',click,true);window.removeEventListener('error',fault)};
 },[]);
 useEffect(()=>{
  const timer=setTimeout(()=>{
   const before=page.current?.key||'',missing=!!document.querySelector('.next-error-h1'),key=metricsPath(pathname,mode);
   if(missing){
    // Lien cassé : on retient la page qui y mène, jamais l'adresse demandée.
    leaveRef.current();const from=before||inside();page.current=null;entered.current=true;
    if(from&&statsAllowed(true))experience({k:'page',p:from,m:'introuvable',d:device()});
    return;
   }
   if(!key||key===before||!statsAllowed())return;
   leaveRef.current();
   const start=entered.current?before:entry();
   if(!entered.current){const via=campaign(new URLSearchParams(location.search).get('via'));if(via&&arrived())experience({k:'via',i:via})}
   if(start&&start!==key)experience({k:'flow',a:start,b:key});
   page.current={key,since:document.visibilityState==='visible'?performance.now():0,active:0,bottom:reach(),height:document.documentElement.scrollHeight,hard:!entered.current,annoyed:false,broken:false,sent:false};
   entered.current=true;
  },400);
  return()=>clearTimeout(timer);
 },[pathname,mode]);
 return note?<p role="status" className="fixed inset-x-4 bottom-6 z-[200] mx-auto max-w-md rounded-xl bg-club-blue-darkest px-5 py-4 text-center text-white shadow-2xl ring-1 ring-club-yellow">{note}</p>:null;
}
const arrived=()=>(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined)?.type!=='reload'&&(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined)?.type!=='back_forward';
/** Page du site d'où l'on vient quand le navigateur a tout rechargé. */
function inside(){try{const u=new URL(document.referrer);return u.host===location.host?metricsPath(u.pathname,u.searchParams.get('mode')||''):''}catch{return ''}}
function entry(){if(!arrived())return '';const source=sourceOf(document.referrer,location.host);return source?'@'+source:inside()}
