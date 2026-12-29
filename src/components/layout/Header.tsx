"use client";

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {Container} from '@/components/ui/Container';
import {safeImage,safeLink} from '@/lib/sitePresentation';
import {siteMenu} from '@/lib/siteMenu';

type Nav={title:string;href:string;group?:string;group_order?:number;sort_order?:number};
const active=(path:string,href:string)=>href.includes('vue=classement')?false:href==='/'?path==='/':path===href.split(/[?#]/)[0]||path.startsWith(href.split(/[?#]/)[0]+'/');
const chevron=<i className="fa-solid fa-chevron-down" aria-hidden="true"/>;

export function Header({navigation=[],logo,configured=false,hordeMenu=''}:{navigation?:Nav[];logo?:string;configured?:boolean;hordeMenu?:string}){
 const pathname=usePathname();
 const [open,setOpen]=useState(false),[group,setGroup]=useState(''),[mobileGroup,setMobileGroup]=useState('');
 const items=siteMenu({navigation,configured,hordeMenu});
 const close=()=>{setOpen(false);setGroup('');setMobileGroup('')};
 const link=(n:Nav)=> <Link key={n.href} href={safeLink(n.href)} onClick={close}>{n.title}</Link>;
 return <header className="ah-clan-header sticky top-0 z-50 border-b-2 border-club-yellow bg-club-blue-darkest">
  <Container className="ah-header-inner flex h-20 items-center justify-between gap-3">
   <Link href="/" className="flex shrink-0" onClick={close}><img src={safeImage(logo,'/images/logo-club.png')} alt="Avignon Handball" className="h-12 w-auto max-w-[180px] object-contain"/></Link>
   <nav className="ah-clan-desktop" aria-label="Menu principal" onKeyDown={e=>{if(e.key==='Escape'){setGroup('');const trigger=e.currentTarget.querySelector<HTMLButtonElement>('[aria-expanded="true"]');trigger?.focus()}}}>
    {items.map((item,k)=>{
     if(!item.group)return <Link key={item.title} className={`ah-nav-item ah-nav-join ${active(pathname,item.links[0].href)?'active':''}`} href={safeLink(item.links[0].href)} onClick={close}>{item.title}</Link>;
     const selected=group===item.title,wide=item.sections.length>1,marked=item.links.some(n=>active(pathname,n.href));
     return <div key={item.title} className={`ah-clan-nav-group ${wide?'ah-clan-nav-wide':''}`} onPointerEnter={e=>{if(e.pointerType==='mouse')setGroup(item.title)}} onPointerLeave={e=>{if(e.pointerType==='mouse')setGroup('')}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setGroup('')}}>
      <div className={`ah-clan-trigger ${marked?'active':''}`}>
       {item.primaryHref?<Link href={safeLink(item.primaryHref)} className="ah-nav-item ah-clan-primary" onClick={close}>{item.title}</Link>:null}
       <button type="button" className={`ah-nav-item ${item.primaryHref?'ah-clan-chevron':''} ${marked?'active':''}`} aria-label={item.primaryHref?'Ouvrir les rubriques de '+item.title:undefined} aria-expanded={selected} aria-controls={'ah-menu-'+k} onClick={e=>setGroup(g=>g===item.title&&(e.detail===0||!window.matchMedia('(hover: hover)').matches)?'':item.title)}>{!item.primaryHref&&item.title} {chevron}</button>
      </div>
      {selected&&<div id={'ah-menu-'+k} className={`ah-clan-dropdown ${wide?'ah-clan-mega':''} ${item.title==='Le Clan'?'ah-clan-mega-clan':''} ${item.title==='La Meute'?'ah-clan-mega-meute':''}`}>
       {item.subtitle&&<div className="ah-clan-section-heading"><i className="fa-solid fa-newspaper" aria-hidden="true"/><div><p>{item.subtitle}</p></div></div>}
       <div className="ah-clan-columns" style={wide?{gridTemplateColumns:`repeat(${Math.min(item.sections.length,4)},minmax(0,1fr))`}:undefined}>
        {item.sections.map(s=><section key={s.title} className="ah-clan-section">
         {s.title&&<div className="ah-clan-section-heading">{s.icon&&<i className={'fa-solid '+s.icon} aria-hidden="true"/>}<div><p>{s.title}</p>{s.subtitle&&<small>{s.subtitle}</small>}</div></div>}
         {s.links.map(link)}
        </section>)}
       </div>
       {item.primaryHref&&<Link className="ah-clan-overview" href={safeLink(item.primaryHref)} onClick={close}>Voir toutes les équipes et activités <i className="fa-solid fa-arrow-right" aria-hidden="true"/></Link>}
      </div>}
     </div>;
    })}
   </nav>
   <button type="button" className="ah-clan-mobile-toggle text-white p-3" aria-label={open?'Fermer le menu':'Menu'} aria-controls="ah-mobile-nav" aria-expanded={open} onClick={()=>{setOpen(!open);setMobileGroup('')}}><i className={`fa-solid ${open?'fa-xmark':'fa-bars'}`} aria-hidden="true"/></button>
  </Container>
  {open&&<nav id="ah-mobile-nav" className="ah-clan-mobile" aria-label="Menu mobile" onKeyDown={e=>{if(e.key==='Escape'){close();e.currentTarget.closest('header')?.querySelector<HTMLButtonElement>('.ah-clan-mobile-toggle')?.focus()}}}>
   {items.map((item,k)=>item.group?<div key={item.title} className="ah-clan-mobile-group">
    <button type="button" className="ah-clan-mobile-summary" aria-expanded={mobileGroup===item.title} aria-controls={'ah-mobile-group-'+k} onClick={()=>setMobileGroup(g=>g===item.title?'':item.title)}><span>{item.title}</span>{chevron}</button>
    {mobileGroup===item.title&&<div id={'ah-mobile-group-'+k} className="ah-clan-mobile-content">
     {item.subtitle&&<div className="ah-clan-section-heading"><i className="fa-solid fa-newspaper" aria-hidden="true"/><div><p>{item.subtitle}</p></div></div>}
     {item.primaryHref&&<Link className="ah-clan-overview" href={safeLink(item.primaryHref)} onClick={close}>Toutes les équipes et activités <i className="fa-solid fa-arrow-right" aria-hidden="true"/></Link>}
     {item.sections.map(s=>item.sections.length>1?<details key={s.title} className="ah-clan-mobile-section">
      <summary>{s.icon&&<i className={'fa-solid '+s.icon} aria-hidden="true"/>}<span>{s.title}{s.subtitle&&<small>{s.subtitle}</small>}</span>{chevron}</summary>
      {s.links.map(link)}
     </details>:<div key={s.title}>{s.links.map(link)}</div>)}
    </div>}
   </div>:<Link key={item.title} className="ah-nav-item ah-nav-join ah-clan-mobile-join" href={safeLink(item.links[0].href)} onClick={close}>{item.title}</Link>)}
   <Link href="/contact" className="ah-clan-mobile-contact" onClick={close}><i className="fa-solid fa-envelope" aria-hidden="true"/> Nous contacter</Link>
  </nav>}
 </header>;
}
