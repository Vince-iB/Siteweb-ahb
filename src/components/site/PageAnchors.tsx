"use client";
import {useEffect,useRef,useState} from 'react';
import {Container} from '@/components/ui/Container';
import {normalizeLayout} from '@/lib/visualPageModel';
import {useVisualPage} from './VisualPage';

/** `block` : bloc de la page dont dépend le lien ; masqué dans la Régie, le lien disparaît avec lui. */
export type PageAnchor={id:string;label:string;block?:string};

/** Liens vers les parties de la page, qui restent sous le menu pendant la lecture. */
export function PageAnchors({anchors}:{anchors:PageAnchor[]}){
 const page=useVisualPage(),layout=normalizeLayout(page?.layout,page?.slug||'');
 const off=[...layout.hidden,...layout.deleted] as string[];
 const shown=anchors.filter(a=>!a.block||!off.includes(a.block)),ids=shown.map(a=>a.id).join('|');
 const [current,setCurrent]=useState(''),row=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const parts=ids.split('|').map(id=>document.getElementById(id)).filter(x=>!!x);
  let frame=0;
  const read=()=>{frame=0;const passed=parts.filter(p=>p.getBoundingClientRect().top<=190);
   const end=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;
   setCurrent((end&&passed.length?parts.at(-1):passed.at(-1))?.id||'');};
  const onScroll=()=>{frame||=requestAnimationFrame(read);};
  read();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
 },[ids]);
 // Sur téléphone, le lien actif reste visible dans la rangée qui défile.
 useEffect(()=>{const box=row.current,link=box?.querySelector<HTMLElement>('[aria-current]');box?.scrollTo({left:link?link.offsetLeft-box.clientWidth/2+link.clientWidth/2:0});},[current]);
 if(shown.length<2)return null;
 return <nav className="ah-anchors" aria-label="Dans cette page"><Container><div ref={row} className="ah-anchors-row">{shown.map(a=><a key={a.id} href={'#'+a.id} aria-current={current===a.id?'true':undefined}>{a.label}</a>)}</div></Container></nav>;
}
