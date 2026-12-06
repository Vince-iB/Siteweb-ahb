"use client";
import {createContext,useContext,useEffect,useState,Fragment,type ReactNode,type CSSProperties} from 'react';
import type {SitePage,SiteSettings} from '@/lib/site';
import {cleanPage,normalizeLayout,nativeFor,previewProtocol,safeAsset} from '@/lib/visualPageModel';
import {Container} from '@/components/ui/Container';
import Link from 'next/link';

type EditorPage=ReturnType<typeof cleanPage>;
type Block=NonNullable<ReturnType<typeof import('@/lib/visualPageModel').cleanBlock>>;
const VisualContext=createContext<{page?:SitePage}|null>(null);
export function useVisualPage(fallback?:SitePage){const c=useContext(VisualContext);return c?c.page:fallback;}
export function useNativeContent():Pick<SiteSettings,'historyMilestones'|'historyGallery'|'technicalSections'|'orgOrder'|'orgSizes'|'staffSize1'|'staffSize2'>{const page=useVisualPage();return normalizeLayout(page?.layout,page?.slug||'').nativeContent as Pick<SiteSettings,'historyMilestones'|'historyGallery'|'technicalSections'|'orgOrder'|'orgSizes'|'staffSize1'|'staffSize2'>;}
export function useNativeValue(key:string,fallback:string=''):string{const page=useVisualPage();const edits=normalizeLayout(page?.layout,page?.slug||'').nativeEdits as Record<string,string>;return edits[key]||fallback;}
export function EditorialPlaceholder(){const page=useVisualPage();const layout=normalizeLayout(page?.layout,page?.slug||'');return !page?.body&&!layout.blocks.some(b=>!layout.hidden.includes(b.id))?<p>Contenu en cours de préparation.</p>:null;}
export function NativeText({field,children}:{field:string;children:ReactNode}){const value=useNativeValue(field);const color=useNativeValue(field+'Color');const content=value&&/^(les )?équipes phares$/i.test(String(value).trim())&&field==='teamsEyebrow'?'Les équipes fanions':value||children;return color?<span style={{color}}>{content}</span>:content;}
function blockStyle(block:Block):CSSProperties{
 const image=safeAsset(block.background);
 return {backgroundColor:block.bg||undefined,color:block.fg||undefined,textAlign:block.align as CSSProperties['textAlign'],backgroundImage:image?`linear-gradient(90deg,rgba(6,14,48,.65),rgba(6,14,48,.38)),url(${JSON.stringify(image)})`:block.bg2?`linear-gradient(135deg,${block.bg||'#101d35'},${block.bg2})`:undefined,backgroundPosition:block.position,backgroundSize:'cover',...(image&&!block.fg?{color:'#fff'}:{})};
}
function ContentBlock({block}:{block:Block}){
 const photo=safeAsset(block.image),href=safeAsset(block.href);
 const copy=<div className="min-w-0">{block.title&&<h2 style={{color:block.titleColor||undefined}} className="font-display uppercase text-4xl sm:text-5xl leading-tight mb-4">{block.title}</h2>}{block.text&&<p style={{color:block.fg||undefined}} className="whitespace-pre-wrap leading-relaxed text-lg break-words">{block.text}</p>}{block.button&&href&&<Link className="inline-flex mt-6 rounded-full bg-club-yellow text-club-blue-darkest font-subtitle font-semibold uppercase px-6 py-3" href={href}>{block.button}</Link>}</div>;
 const picture=photo?<img src={photo} alt={block.alt} loading="lazy" className={`w-full ${block.type==='image'?'max-h-[720px] object-contain':'aspect-[4/3] object-cover clip-corner'}`} style={{objectPosition:block.position}}/>:null;
 return <section className="py-10 sm:py-16" style={blockStyle(block)}><Container>{block.type==='split'?<div className="grid md:grid-cols-2 gap-8 items-center">{block.side==='left'?<>{picture}{copy}</>:<>{copy}{picture}</>}</div>:block.type==='image'?<div className="space-y-4">{copy}{picture}</div>:<div className={block.align==='center'?'max-w-3xl mx-auto':block.align==='right'?'max-w-3xl ml-auto':'max-w-3xl'}>{copy}</div>}</Container></section>;
}
export function VisualPage({slug,page,hero,slots={}}:{slug:string;page?:SitePage;hero:ReactNode;slots?:Record<string,ReactNode>}){
 const [draft,setDraft]=useState<EditorPage|null>(null),[studio,setStudio]=useState(false),[selected,setSelected]=useState('');
 useEffect(()=>{
  if(window.parent===window||new URLSearchParams(location.search).get('__studio')!=='1'||!document.referrer)return;
  let origin:string;try{origin=new URL(document.referrer).origin;}catch{return;}
  if(!/^https?:\/\//.test(origin))return;
  const ready=()=>window.parent.postMessage({protocol:previewProtocol,type:'ready',slug},origin);
  function receive(event:MessageEvent){if(event.source!==window.parent||event.origin!==origin||event.data?.protocol!==previewProtocol||event.data?.slug!==slug)return;
   if(event.data.type==='ping'){ready();return;}
   if(event.data.type==='draft'&&event.data.page&&typeof event.data.page==='object'){setDraft(cleanPage(event.data.page,slug));setSelected(typeof event.data.selected==='string'?event.data.selected:'');setStudio(true);}
  }
  // Preview is read-only. Prevent links, form submissions and navigation inside the embedded document.
  const prevent=(e:Event)=>{if(e.type==='submit'||(e.target instanceof Element&&e.target.closest('a'))){e.preventDefault();e.stopImmediatePropagation();}};
  window.addEventListener('message',receive);document.addEventListener('click',prevent,true);document.addEventListener('submit',prevent,true);ready();
  return()=>{window.removeEventListener('message',receive);document.removeEventListener('click',prevent,true);document.removeEventListener('submit',prevent,true);};
 },[slug]);
 useEffect(()=>{if(!studio)return;const el=Array.from(document.querySelectorAll<HTMLElement>('[data-ah-studio-section]')).find(x=>x.dataset.ahStudioSection===selected);el?.scrollIntoView({block:'start',behavior:'smooth'});},[selected,studio]);
 const active:SitePage|undefined=draft?{...draft,id:page?.id||'studio-preview'}:page;
 const layout=normalizeLayout(active?.layout,slug);
 const style={...(layout.primary?{'--color-club-blue':layout.primary,'--color-club-blue-darkest':layout.primary}:{}),...(layout.accent?{'--color-club-yellow':layout.accent}:{}),backgroundColor:layout.background||undefined} as CSSProperties;
 const names=new Map<string,string>([['hero','Bandeau principal'],['body','Texte complémentaire'],...nativeFor(slug).map((x:string[])=>[x[0],x[1]] as [string,string])]);
 const choose=(id:string)=>{if(!studio)return;try{window.parent.postMessage({protocol:previewProtocol,type:'select',slug,id},new URL(document.referrer).origin);}catch{}};
 const decorate=(id:string,node:ReactNode)=>{const d=(layout.nativeDesign as Record<string,{background:string,mobile:string,fill:string,fill2:string,titleColor:string,textColor:string,position:string}>)[id];if(!d)return node;const gradient=d.fill2?`linear-gradient(135deg,${d.fill||'#101d35'},${d.fill2})`:'none';return <div className={`ah-native-surface ${d.fill||d.fill2||d.background||d.mobile?"ah-native-custom":""} ${d.titleColor?'ah-custom-titles':''} ${d.textColor?'ah-custom-text':''}`} style={{backgroundColor:d.fill||undefined,'--ah-native-bg':d.background?`url(${JSON.stringify(d.background)})`:gradient,'--ah-native-mobile':d.mobile?`url(${JSON.stringify(d.mobile)})`:d.background?`url(${JSON.stringify(d.background)})`:gradient,'--ah-section-title':d.titleColor||undefined,'--ah-section-text':d.textColor||undefined,backgroundPosition:d.position} as CSSProperties}>{node}</div>;};
 const render=(id:string,node:ReactNode)=>studio?<div key={id} data-ah-studio-section={id} style={{position:'relative',outline:selected===id?'3px solid #DDB32C':'1px dashed #DDB32C88',outlineOffset:'-3px'}}><button type="button" className="absolute top-2 right-2 z-40 rounded bg-[#DDB32C] text-[#101D35] px-3 py-1 text-xs font-bold shadow" onClick={()=>choose(id)}>Modifier · {names.get(id)||'Bloc libre'}</button>{decorate(id,node)||<div className="py-12 text-center bg-white text-ink">Section vide · sélectionnez-la pour la compléter.</div>}</div>:<Fragment key={id}>{decorate(id,node)}</Fragment>;
 // A fragment rather than an extra DOM wrapper on the ordinary public page preserves original layout.
 return <VisualContext.Provider value={{page:active}}><main id="main-content" style={style}>{render('hero',hero)}{layout.order.filter((id:string)=>!layout.hidden.includes(id)).map((id:string)=>{const block=layout.blocks.find((b:Block)=>b.id===id);if(id==='body'){if(!active?.body&&!studio)return null;return render(id,active?.body?<Container className="py-10 sm:py-14"><article className="max-w-3xl"><div className="whitespace-pre-wrap leading-relaxed mt-5 text-ink">{active.body}</div></article></Container>:null);}if(block)return render(id,<ContentBlock block={block}/>);return Object.hasOwn(slots,id)?render(id,slots[id]):null;})}</main></VisualContext.Provider>;
}
