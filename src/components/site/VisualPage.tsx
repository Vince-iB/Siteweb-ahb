"use client";
import {DescriptionText} from '@/components/site/DescriptionText';
import {createContext,useContext,useEffect,useState,useRef,Fragment,type ReactNode,type CSSProperties} from 'react';
import type {SitePage,SiteSettings} from '@/lib/site';
import {cleanPage,normalizeLayout,nativeFor,nativeFieldsFor,previewProtocol,safeAsset} from '@/lib/visualPageModel';
import {Container} from '@/components/ui/Container';
import {homeDisplayOrder} from '@/lib/homePulse';
import Link from 'next/link';

type EditorPage=ReturnType<typeof cleanPage>;
type Block=NonNullable<ReturnType<typeof import('@/lib/visualPageModel').cleanBlock>>;
const VisualContext=createContext<{page?:SitePage;studio?:boolean;edit?:(id:string,key:string,value:string)=>void}|null>(null);
// Text only; no HTML is persisted. Keep the public rendering unchanged outside the studio.
export function StudioText({id,field,children}:{id:string;field:string;children:ReactNode}){const context=useContext(VisualContext);const [editing,setEditing]=useState(false),[initial,setInitial]=useState('');const el=useRef<HTMLSpanElement>(null);const cancel=useRef(false);useEffect(()=>{if(editing&&el.current){el.current.focus();}},[editing]);if(!context?.studio)return <>{children}</>;if(!editing)return <span key="display" className="ah-studio-editable" title="Double-cliquez pour modifier le texte" onDoubleClick={e=>{e.preventDefault();e.stopPropagation();setInitial(e.currentTarget.innerText);cancel.current=false;setEditing(true);}}>{children}</span>;return <span key="edit" ref={el} className="ah-studio-editable" contentEditable suppressContentEditableWarning onPaste={e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'));}} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();cancel.current=true;e.currentTarget.blur();}else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.currentTarget.blur();}}} onBlur={e=>{const value=e.currentTarget.innerText;setEditing(false);if(!cancel.current&&value!==initial)context.edit?.(id,field,value);}}>{initial}</span>;}

export function useVisualPage(fallback?:SitePage){const c=useContext(VisualContext);return c?c.page:fallback;}
export function useNativeContent():Pick<SiteSettings,'historyMilestones'|'historyGallery'|'technicalSections'|'orgOrder'|'orgSizes'|'staffSize1'|'staffSize2'>{const page=useVisualPage();return normalizeLayout(page?.layout,page?.slug||'').nativeContent as Pick<SiteSettings,'historyMilestones'|'historyGallery'|'technicalSections'|'orgOrder'|'orgSizes'|'staffSize1'|'staffSize2'>;}
export function useNativeValue(key:string,fallback:string=''):string{const page=useVisualPage();const edits=normalizeLayout(page?.layout,page?.slug||'').nativeEdits as Record<string,string>;return edits[key]||fallback;}
export function EditorialPlaceholder(){const page=useVisualPage();const layout=normalizeLayout(page?.layout,page?.slug||'');return !page?.body&&!layout.blocks.some(b=>!layout.hidden.includes(b.id))?<p>Contenu en cours de préparation.</p>:null;}
export function NativeText({field,children}:{field:string;children:ReactNode}){const value=useNativeValue(field);const color=useNativeValue(field+'Color');const content=value&&/^(les )?équipes phares$/i.test(String(value).trim())&&field==='teamsEyebrow'?'Les équipes fanions':value?<DescriptionText value={value}/>:children;const page=useVisualPage();const id=nativeFor(page?.slug||'').find(([section]:string[])=>nativeFieldsFor(page?.slug||'',section).some(([key]:string[])=>key===field))?.[0];const editable=id?<StudioText id={id} field={field}>{content}</StudioText>:content;return color?<span style={{color}}>{editable}</span>:editable;}
function isNeutralHomeWhite(value:string):boolean{
 const raw=value.trim().replace(/^#/,'');
 const hex=raw.length===3?raw.split('').map(x=>x+x).join(''):raw;
 if(!/^[a-f\d]{6}$/i.test(hex))return false;
 const rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16));
 return Math.min(...rgb)>=235&&Math.max(...rgb)-Math.min(...rgb)<=12;
}
function blockStyle(block:Block):CSSProperties{
 const image=safeAsset(block.background);
 return {backgroundColor:block.bg||undefined,color:block.fg||undefined,textAlign:block.align as CSSProperties['textAlign'],backgroundImage:image?`linear-gradient(90deg,rgba(6,14,48,.65),rgba(6,14,48,.38)),url(${JSON.stringify(image)})`:block.bg2?`linear-gradient(${block.gradientAngle}deg,${block.bg||'#101d35'},${block.bg2})`:undefined,backgroundPosition:block.position,backgroundSize:'cover',...(image&&!block.fg?{color:'#fff'}:{})};
}
function ContentBlock({block}:{block:Block}){
 const photo=safeAsset(block.image),href=safeAsset(block.href);
 const copy=<div className="min-w-0">{block.title&&<h2 style={{color:block.titleColor||undefined}} className="font-display uppercase text-4xl sm:text-5xl leading-tight mb-4"><StudioText id={block.id} field="title">{block.title}</StudioText></h2>}{block.text&&<p style={{color:block.fg||undefined}} className="whitespace-pre-wrap leading-relaxed text-lg break-words"><StudioText id={block.id} field="text">{block.text}</StudioText></p>}{block.button&&href&&<Link className="inline-flex mt-6 rounded-full bg-club-yellow text-club-blue-darkest font-subtitle font-semibold uppercase px-6 py-3" href={href}><StudioText id={block.id} field="button">{block.button}</StudioText></Link>}</div>;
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
  const prevent=(e:Event)=>{if(e.type==='submit'||(e.target instanceof Element&&e.target.closest('a'))){e.preventDefault();if(!(e.target instanceof Element&&e.target.closest('.ah-studio-editable')))e.stopImmediatePropagation();}};
  window.addEventListener('message',receive);document.addEventListener('click',prevent,true);document.addEventListener('submit',prevent,true);ready();
  return()=>{window.removeEventListener('message',receive);document.removeEventListener('click',prevent,true);document.removeEventListener('submit',prevent,true);};
 },[slug]);
 useEffect(()=>{if(!studio)return;const el=Array.from(document.querySelectorAll<HTMLElement>('[data-ah-studio-section]')).find(x=>x.dataset.ahStudioSection===selected);if(el){const rect=el.getBoundingClientRect();if(rect.top<85||rect.top>window.innerHeight-120)el.scrollIntoView({block:'start',behavior:'smooth'});}},[selected,studio]);
 const active:SitePage|undefined=draft?{...draft,id:page?.id||'studio-preview'}:page;
 const layout=normalizeLayout(active?.layout,slug);
 const style={...(layout.primary?{'--color-club-blue':layout.primary,'--color-club-blue-darkest':layout.primary}:{}),...(layout.accent?{'--color-club-yellow':layout.accent}:{}),...(layout.background?{background:layout.background}:{})} as CSSProperties;
 const names=new Map<string,string>([['hero','Bandeau principal'],['body','Texte complémentaire'],...nativeFor(slug).map((x:string[])=>[x[0],x[1]] as [string,string])]);
 const choose=(id:string)=>{if(!studio)return;try{window.parent.postMessage({protocol:previewProtocol,type:'select',slug,id},new URL(document.referrer).origin);}catch{}};
 const edit=(id:string,key:string,value:string)=>{if(!studio)return;try{window.parent.postMessage({protocol:previewProtocol,type:'edit-text',slug,id,key,value},new URL(document.referrer).origin);}catch{}};
 const decorate=(id:string,node:ReactNode)=>{const stored=(layout.nativeDesign as Record<string,{background:string,mobile:string,fill:string,fill2:string,gradientAngle:number,titleColor:string,textColor:string,position:string}>)[id];if(!stored)return node;
 // A plain near-white legacy fill is the neutral canvas of the new homepage.
 // Explicit photographs, gradients, other colours and all saved settings remain intact.
 const isNeutralHomeFill=slug==='accueil'&&!studio&&/^native-[1-6]$/.test(id)&&!stored.background&&!stored.mobile&&!stored.fill2&&isNeutralHomeWhite(stored.fill);
 const isNeutralNewsFill=slug==='actualites'&&!studio&&id==='native-1'&&!stored.background&&!stored.mobile&&!stored.fill2&&isNeutralHomeWhite(stored.fill);
 const d=(isNeutralHomeFill||isNeutralNewsFill)?{...stored,fill:''}:stored;
 const gradient=d.fill2?`linear-gradient(${d.gradientAngle??135}deg,${d.fill||'#101d35'},${d.fill2})`:'none';return <div className={`ah-native-surface ${d.fill||d.fill2||d.background||d.mobile?"ah-native-custom":""} ${d.titleColor?'ah-custom-titles':''} ${d.textColor?'ah-custom-text':''}`} style={{backgroundColor:d.fill||undefined,'--ah-native-fill':d.fill||undefined,'--ah-native-bg':d.background?`url(${JSON.stringify(d.background)})`:gradient,'--ah-native-mobile':d.mobile?`url(${JSON.stringify(d.mobile)})`:d.background?`url(${JSON.stringify(d.background)})`:gradient,'--ah-section-title':d.titleColor||undefined,'--ah-section-text':d.textColor||undefined,backgroundPosition:d.position} as CSSProperties}>{node}</div>;};
 const slotStyle=(id:string):CSSProperties=>{const d=(layout.nativeDesign as Record<string,{background:string;mobile:string;fill:string;fill2:string;gradientAngle:number;position:string}>)[id];if(!d)return {};const gradient=d.fill2?`linear-gradient(${d.gradientAngle??135}deg,${d.fill||'#101d35'},${d.fill2})`:undefined;return {'--ah-cut-bg':d.background?`url(${JSON.stringify(d.background)})`:gradient,'--ah-cut-mobile':d.mobile?`url(${JSON.stringify(d.mobile)})`:undefined,'--ah-cut-fill':d.fill||undefined,'--ah-cut-position':d.position||'center'} as CSSProperties;};
 const render=(id:string,node:ReactNode)=>studio?<div key={id} data-ah-studio-section={id} onClick={e=>{if(!(e.target instanceof Element)||!e.target.closest('button,input,textarea,select,a,label,[contenteditable=true],.ah-studio-editable'))choose(id);}} style={{scrollMarginTop:85,position:'relative',outline:selected===id?'3px solid #DDB32C':'1px dashed #DDB32C88',outlineOffset:'-3px'}}><button type="button" className="absolute top-2 right-2 z-40 rounded bg-[#DDB32C] text-[#101D35] px-3 py-1 text-xs font-bold shadow" onClick={()=>choose(id)}>Modifier · {names.get(id)||'Bloc libre'}</button>{decorate(id,node)||<div className="py-12 text-center bg-white text-ink">Section vide · sélectionnez-la pour la compléter.</div>}</div>:slug==='accueil'&&(id==='hero'||/^native-[1-6]$/.test(id))?<div key={id} className="ah-home-slot" data-ah-home-slot={id} style={slotStyle(id)}>{decorate(id,node)}</div>:<Fragment key={id}>{decorate(id,node)}</Fragment>;
 // Join the adjacent public weekend and news sections on a single backdrop.
 const order=(slug==='accueil'?homeDisplayOrder(layout.order,studio):layout.order).filter((id:string)=>!layout.hidden.includes(id));
 const renderItem=(id:string)=>{const block=layout.blocks.find((b:Block)=>b.id===id);if(id==='body'){if(!active?.body&&!studio)return null;return render(id,active?.body?<Container className={slug==='accueil'?'py-10 sm:py-14':'ah-premium-lead'}><article className="max-w-3xl"><div className={'whitespace-pre-wrap leading-relaxed '+(slug==='accueil'?'mt-5 text-ink':'')}><StudioText id="body" field="body"><DescriptionText value={active.body}/></StudioText></div></article></Container>:null);}if(block)return render(id,<ContentBlock block={block}/>);return Object.hasOwn(slots,id)?render(id,slots[id]):null;};
 const pairedIndex=slug==='accueil'&&!studio?order.findIndex((id:string,i:number)=>id==='native-3'&&order[i+1]==='native-2'):-1;
 const newsDesign=(layout.nativeDesign as Record<string,{background:string;mobile:string;fill:string;fill2:string;gradientAngle:number;position:string}>)['native-2'];
 const newsGradient=newsDesign?.fill2?`linear-gradient(${newsDesign.gradientAngle??135}deg,${newsDesign.fill||'#101d35'},${newsDesign.fill2})`:undefined;
 const sharedStyle={'--ah-paired-news-bg':newsDesign?.background?`url(${JSON.stringify(newsDesign.background)})`:newsGradient,'--ah-paired-news-mobile':newsDesign?.mobile?`url(${JSON.stringify(newsDesign.mobile)})`:undefined,'--ah-paired-news-fill':newsDesign?.fill&&!isNeutralHomeWhite(newsDesign.fill)?newsDesign.fill:undefined,'--ah-paired-news-position':newsDesign?.position||'center'} as CSSProperties;
 return <VisualContext.Provider value={{page:active,studio,edit}}><main id="main-content" className={slug==='accueil'&&!studio?'ah-home-page':slug!=='accueil'?'ah-premium':undefined} style={style}>{!layout.deleted.includes('hero')&&render('hero',hero)}{order.map((id:string,i:number)=>i===pairedIndex&&pairedIndex>=0?<div key="weekend-news" className="ah-weekend-news-flow" style={sharedStyle}>{renderItem(id)}{renderItem(order[i+1])}</div>:pairedIndex>=0&&i===pairedIndex+1?null:renderItem(id))}</main></VisualContext.Provider>;
}
