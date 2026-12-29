'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {STOPS,LEGS} from '@/data/voyage.js';
import {position,stage} from '@/lib/voyage.js';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {ClearBand} from '@/components/ui/ClearBand';
import './horde.css';
import './voyage.css';
type Trip={team:string;name:string;date:string;town:string;km:number;est:boolean};
type Week={sat:string;km:number;total:number;trips:Trip[];future:boolean};
export type VoyageData={weeks:Week[];now:number;total:number;trips:number;estimated:number;unknown:number;teams:{id:string;slug:string;name:string;km:number}[]};
type View=[number,number,number];
const nf=(n:number)=>Math.round(n).toLocaleString('fr-FR');
const label=(d:string)=>new Date(d+'T12:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'UTC'});
const line=(p:number[][])=>'M'+p.map(c=>c.map(v=>v.toFixed(2)).join(' ')).join('L');
const s=(n:number)=>n>1?'s':'';

/** Cadre à montrer : le tronçon en cours, ou tout le trajet. */
function target(km:number,ratio:number,whole:boolean):View{
 const {i,xy}=position(km),pts=whole?STOPS.map(p=>p.xy):[STOPS[i].xy,STOPS[Math.min(i+1,STOPS.length-1)].xy,xy];
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 return [(x0+x1)/2,(y0+y1)/2,Math.max((x1-x0)*1.5,(y1-y0)*1.7*ratio,120)];
}
/** Dessin direct dans le SVG : un rendu React par image serait trop lourd sur téléphone. */
function draw(svg:SVGSVGElement,km:number,[x,y,w]:View){
 const cw=svg.clientWidth||1,ch=svg.clientHeight||1,h=w*ch/cw,u=w/cw,{i,xy,path}=position(km);
 svg.setAttribute('viewBox',[x-w/2,y-h/2,w,h].join(' '));
 svg.querySelectorAll<SVGPathElement>('[data-leg]').forEach((l,j)=>{l.style.display=j<i?'':'none';});
 svg.querySelector('[data-now]')!.setAttribute('d',path.length>1?line(path):'M0 0');
 const px=(xy[0]-x)/u+cw/2,py=(xy[1]-y)/u+ch/2,placed=[[px-28,py-62,px+28,py]];
 const groups=[...svg.querySelectorAll('[data-stop]')],near=(j:number)=>Math.min(Math.abs(j-i),Math.abs(j-i-1));
 for(const j of groups.map((_,n)=>n).sort((a,b)=>near(a)-near(b))){
  const dot=groups[j].firstElementChild!,text=groups[j].lastElementChild as SVGTextElement,sx=(STOPS[j].xy[0]-x)/u+cw/2,sy=(STOPS[j].xy[1]-y)/u+ch/2,tw=(text.textContent||'').length*9.4,end=sx+tw+14>cw,bx=end?sx-tw-10:sx+10,box=[bx,sy-12,bx+tw,sy+12];
  dot.setAttribute('r',String(5*u));dot.setAttribute('class',STOPS[j].km<=km?'ah-voyage-seen':'ah-voyage-ahead');
  text.setAttribute('font-size',String(16*u));text.setAttribute('stroke-width',String(4*u));text.setAttribute('text-anchor',end?'end':'start');text.setAttribute('x',String((end?-10:10)*u));text.setAttribute('y',String(5*u));
  const hit=box[0]<4||box[2]>cw-4||placed.some(b=>b[0]<box[2]&&b[2]>box[0]&&b[1]<box[3]&&b[3]>box[1]);text.style.display=hit?'none':'';if(!hit)placed.push(box);
 }
 const wolf=svg.querySelector('image')!,size=62*u;
 for(const [k,v] of Object.entries({width:size,height:size,x:xy[0]-size/2,y:xy[1]-size*1.02}))wolf.setAttribute(k,String(v));
}

export function GrandVoyage({data}:{data:VoyageData}){
 const {weeks,now}=data;
 const [pos,setPos]=useState(now),[playing,setPlaying]=useState(false),[whole,setWhole]=useState(false);
 const svgRef=useRef<SVGSVGElement>(null),kmRef=useRef<HTMLSpanElement>(null),shown=useRef(data.total),view=useRef<View|null>(null);
 const goal=weeks[pos]?.total??0;
 useEffect(()=>{
  const svg=svgRef.current;if(!svg)return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let raf=0,since=0;
  const paint=(jump:boolean)=>{
   const t=target(shown.current,(svg.clientWidth||1)/(svg.clientHeight||1),whole),v=view.current;
   view.current=!v||jump?t:v.map((n,j)=>n+(t[j]-n)*.1) as View;
   draw(svg,shown.current,view.current);if(kmRef.current)kmRef.current.textContent=nf(shown.current);
   return Math.abs(view.current[0]-t[0])+Math.abs(view.current[1]-t[1])+Math.abs(view.current[2]-t[2])<t[2]*.005;
  };
  const step=(ts:number)=>{
   const d=goal-shown.current;shown.current=Math.abs(d)<2?goal:shown.current+d*.1;
   const settled=paint(false);
   if(shown.current===goal&&playing){since||=ts;if(ts-since>350){if(pos<now)setPos(pos+1);else setPlaying(false);return;}}
   else if(shown.current===goal&&settled)return;
   raf=requestAnimationFrame(step);
  };
  if(calm){shown.current=goal;paint(true);}else{if(!view.current)paint(true);raf=requestAnimationFrame(step);}
  const resize=new ResizeObserver(()=>paint(true));resize.observe(svg);
  return()=>{cancelAnimationFrame(raf);resize.disconnect();};
 },[goal,pos,now,playing,whole]);
 function replay(){
  if(playing){setPlaying(false);return;}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPos(pos>=now?0:pos+1);return;}
  shown.current=0;view.current=null;setPos(0);setPlaying(true);
 }
 const week=weeks[pos],before=week?week.total-week.km:0,at=stage(goal,before),rest=week?.trips.slice(5)||[];
 const caption=week?`${week.future?'À venir, week-end':'Week-end'} du ${label(week.sat)}`:'';
 return <><Container className="ah-premium-body"><p className="ah-voyage-back"><Link href="/la-horde">← Sur les traces de la Horde</Link></p><IvoryCard><section className="ah-horde ah-voyage">
  <p className="ah-voyage-lead">Chaque fois qu’une de nos équipes part jouer, ses kilomètres aller-retour s’ajoutent au compteur du club et la meute avance. Des plus jeunes aux seniors, elle va d’Avignon à Sydney en passant par les villes olympiques du handball.</p>
  <div className="ah-voyage-map"><svg ref={svgRef} viewBox="100 0 400 240" role="img" aria-label={`Carte du voyage : la meute a passé ${at.here.name}`}>
   <use className="ah-voyage-land" href="/voyage/monde.svg#terres"/>
   {LEGS.map((l,i)=><path key={i} className="ah-voyage-todo" d={line(l)}/>)}
   {LEGS.map((l,i)=><path key={i} data-leg className="ah-voyage-done" d={line(l)}/>)}
   <path data-now className="ah-voyage-done" d="M0 0"/>
   {STOPS.map(p=><g key={p.name} data-stop transform={`translate(${p.xy.join(' ')})`}><circle r="1"/><text>{p.name} {p.year}</text></g>)}
   <image href="/images/staff-avatars/h1.webp" width="0" height="0"/>
  </svg><button type="button" onClick={()=>setWhole(!whole)}>{whole?'Suivre la meute':'Voir tout le trajet'}</button></div>
  {!week?<p>La meute attend le premier déplacement de la saison au gymnase André Gimard.</p>:<div className="ah-voyage-dash"><div>
   <p className="ah-voyage-km"><span ref={kmRef}>{nf(data.total)}</span> km</p>
   <p className="ah-voyage-where">{at.reached?`La meute atteint ${at.reached.name} ! `:`Après ${at.here.name}. `}{at.next?`Plus que ${nf(at.left)} km avant ${at.next.name}.`:'Le voyage est bouclé.'}</p>
   {at.here.fact&&<p>{at.here.name} {at.here.fact}</p>}
   <div className="ah-tools ah-voyage-play"><button type="button" onClick={replay}>{playing?'Pause':'Rejouer la saison'}</button>
   <input type="range" min={0} max={weeks.length-1} value={pos} aria-label="Week-end de la saison" aria-valuetext={caption} onChange={e=>{setPlaying(false);setPos(Number(e.target.value));}}/></div>
  </div><div>
   <h2>{caption} : {week.future?'+':''}{nf(week.km)} km</h2>
   <ul className="ah-voyage-trips">{week.trips.slice(0,5).map(t=><li key={t.team+t.date}><span>{t.town}<small>{t.name}</small></span><b>{nf(t.km)} km</b></li>)}
   {rest.length>0&&<li><span>Et {rest.length} autre{s(rest.length)} déplacement{s(rest.length)}</span><b>{nf(rest.reduce((n,t)=>n+t.km,0))} km</b></li>}</ul>
  </div></div>}</section></IvoryCard></Container>
  {week&&<ClearBand dark><section className="ah-horde ah-voyage"><h2>Qui fait avancer la meute ?</h2>
  <ul className="ah-voyage-bars">{data.teams.map(t=><li key={t.id}><a href={`/equipes/${t.slug}?onglet=deplacements`}><span>{t.name}</span><b>{nf(t.km)} km</b><i style={{width:`${t.km/data.teams[0].km*100}%`}}/></a></li>)}</ul>
  <p className="ah-voyage-note">{data.trips} déplacement{s(data.trips)} joué{s(data.trips)} cette saison{data.estimated>0&&`, dont ${data.estimated} avec une distance estimée d’après la ville`}. {data.unknown>0&&`${data.unknown} non compté${s(data.unknown)}, faute de lieu connu. `}Un déplacement compte dès que le résultat est publié. Entre les villes olympiques, le trajet est à vol d’oiseau : ce parcours est symbolique, nos équipes ne l’ont pas réellement effectué.</p></section></ClearBand>}
 </>;
}
