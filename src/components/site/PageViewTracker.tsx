'use client';
import {useEffect,useRef} from 'react';
import {usePathname,useSearchParams} from 'next/navigation';
import {metricsPath,botAgent,notCounted} from '@/lib/pageMetrics';

export function PageViewTracker(){
 const pathname=usePathname(),params=useSearchParams(),mode=params.get('mode')||'',studio=params.has('__studio');
 const last=useRef('');
 useEffect(()=>{
  if(!pathname||studio||window.parent!==window||navigator.doNotTrack==='1'||(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl||botAgent(navigator.userAgent)||notCounted())return;
  const path=metricsPath(pathname,mode);
  if(!path||last.current===path)return;
  let timer:ReturnType<typeof setTimeout>|undefined;
  const send=()=>{
   if(document.visibilityState!=='visible'||last.current===path||!document.querySelector('main')||document.querySelector('meta[name="robots"][content*="noindex"]'))return;
   last.current=path;
   const body=JSON.stringify({path,device:window.matchMedia('(max-width: 767px)').matches?'mobile':'desktop'});
   void fetch('/api/page-view',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,cache:'no-store',credentials:'same-origin'}).catch(()=>{});
  };
  const visible=()=>{if(document.visibilityState==='visible'){clearTimeout(timer);timer=setTimeout(send,300);}};
  visible();document.addEventListener('visibilitychange',visible);
  return()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',visible)};
 },[pathname,mode,studio]);
 return null;
}
