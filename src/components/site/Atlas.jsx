'use client'
import {partnerHref} from '../../lib/teamLinks.js'
import React,{useState,useRef} from 'react'
import {PartnerSpot} from './PartnerSpot'
export function project([lon,lat],z){
 const n=256*2**z
 return [(lon+180)/360*n,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n]
}
export function fit(points,w,h){
 for(let z=15;z>=1;z--){
  const ps=points.map(p=>project(p,z)),xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1])
  const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys)
  if((b-a<w-146&&d-c<h-136)||z===1)return {x:(a+b)/2,y:(c+d)/2,z}
 }
}
export const colors={win:'#147448',loss:'#bc283d',draw:'#ca6702',away:'#bf8300',home:'#123d81',partner:'#102858',pending:'#586880'}
export const color=(r,week)=>colors[week?r.side:r.outcome]||colors.pending
export default function Atlas({rows,partners,food=false,week,onPick,selected,logo,preview=false}){
 const [view,setView]=useState(null),drag=useRef(null),[size,setSize]=useState([700,370]),root=useRef(null)
 React.useEffect(()=>{
  if(!root.current)return
  const observer=new ResizeObserver(([e])=>{if(e.contentRect.width)setSize([e.contentRect.width,e.contentRect.height])})
  observer.observe(root.current);return ()=>observer.disconnect()
 },[])
 const pts=rows.flatMap(r=>[r.xy,r.origin].filter(Boolean))
 if(!pts.length)return <p>Aucun lieu géolocalisé pour cette sélection.</p>
 const [w,h]=size,v=view||fit(pts,w,h),n=2**v.z,tiles=[]
 for(let i=Math.floor((v.x-w/2)/256);i<=Math.floor((v.x+w/2)/256);i++)
  for(let j=Math.floor((v.y-h/2)/256);j<=Math.floor((v.y+h/2)/256);j++)
   if(j>=0&&j<n)tiles.push(<img key={v.z+'-'+i+'-'+j} className="ah-map-tile" loading="lazy" draggable={false} alt="" src={'https://tile.openstreetmap.org/'+v.z+'/'+((i%n+n)%n)+'/'+j+'.png'} style={{position:'absolute',maxWidth:'none',width:256,height:256,left:i*256-v.x+w/2,top:j*256-v.y+h/2}}/>)
 const pos=p=>{const [x,y]=project(p,v.z);return [x-v.x+w/2,y-v.y+h/2]}
 const pins=[],starts=new Map()
 for(const r of rows){
  if(r.origin&&!rows.some(a=>a.side==="home"&&a.xy?.join()===r.origin.join()))starts.set(r.origin.join(','),r.origin)
  if(!r.xy)continue
  const [x,y]=pos(r.xy)
  const pin=pins.find(p=>p.group[0].xy.join()===r.xy.join()&&(partners||p.group[0].side===r.side))
  if(pin)pin.group.push(r);else pins.push({x,y,group:[r]})
 }
 // Keep separate halls selectable even when they are close at the initial zoom.
 const placed=[]
 for(const p of preview?[]:pins){
  const {x,y}=p
  if(x<-40||x>w+40||y<-40||y>h+40)continue
  for(let i=1;i<=80&&placed.some(a=>Math.abs(a.x-p.x)<64&&Math.abs(a.y-p.y)<62);i++){
   const radius=68*Math.ceil(i/8),angle=i*Math.PI/4
   p.x=x+radius*Math.cos(angle);p.y=y+radius*Math.sin(angle)
   if(p.x<33||p.x>w-33||p.y<25||p.y>h-46){p.x=x;p.y=y}
  }
  placed.push(p)
 }
 const zoom=k=>{const z=Math.max(2,Math.min(18,v.z+k)),scale=2**(z-v.z);setView({z,x:v.x*scale,y:v.y*scale})}
 return <>
 <div className={preview?"ah-atlas ah-atlas-preview":"ah-atlas"} ref={root} onPointerDown={preview?undefined:e=>{
  if(e.target.closest('button,a'))return
  e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,v}
 }} onLostPointerCapture={preview?undefined:()=>drag.current=null} onPointerMove={preview?undefined:e=>{
  const d=drag.current;if(!d||!e.currentTarget.hasPointerCapture(e.pointerId))return
  setView({...d.v,x:d.v.x+d.x-e.clientX,y:d.v.y+d.y-e.clientY})
 }}>
 {tiles}
 <svg width="100%" height="100%" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
 {pins.map(p=>{const [x,y]=pos(p.group[0].xy);return <line key={p.group[0].id} x1={x} y1={y} x2={p.x} y2={p.y} stroke="#102858" strokeWidth="1.5"/>})}
 {rows.map(r=>r.line?.length>0&&<polyline key={r.id} points={r.line.map(p=>pos(p).join(',')).join(' ')} fill="none" stroke={color(r,week)} strokeWidth={selected.includes(r.id)?5:3} strokeOpacity=".84" strokeDasharray={r.done?undefined:'6 5'}/>)}
 </svg>
 {[...starts].map(([key,p])=>{const [left,top]=pos(p);return <span key={key} className="ah-depart" style={{left,top}}>{logo?<img alt="Départ" src={logo}/>:'AH'}</span>})}
 {pins.map(({x,y,group})=>{
  const r=group[0],label=group.map(a=>a.name+' '+(a.venue||'')).join(', ')
  const badge=partners?r.crest:r.away?r.crest:r.club||logo
  const image=badge?<img src={badge} alt=""/>:<b>{(partners?r.name:r.away?r.opponent:'Avignon')?.slice(0,2)}</b>
  const position={left:x,top:y,background:'white',color:'#11264d'}
  if(preview)return <span key={r.id} className="ah-pin" aria-hidden="true" style={position}>{image}</span>
  if(partners&&group.length===1)return <PartnerSpot key={r.id} id={r.id} food={food} className="ah-pin" aria-label={label} title={label} style={position} href={partnerHref(r)} rel="noreferrer">{image}</PartnerSpot>
  const counts=[['win','victoires'],['draw','nuls'],['loss','défaites']].map(([key,title])=>({key,title,n:group.filter(a=>a.done&&a.outcome===key).length})).filter(a=>a.n)
  const pending=group.filter(a=>!a.done).length
  if(pending&&!partners)counts.push({key:'pending',title:'sans résultat',n:pending})
  const desc=label+' '+counts.map(a=>a.n+' '+a.title).join(', ')
  return <button key={r.id} type="button" className="ah-pin" aria-label={desc} title={desc} aria-pressed={group.some(a=>selected.includes(a.id))} style={{...position,borderColor:week?color(r,true):'white'}} onClick={()=>onPick(group.map(a=>a.id))}>
  {image}<span className="ah-counts">{counts.length?counts.map(a=><b key={a.key} data-outcome={a.key} title={a.n+' '+a.title} style={{background:colors[a.key]}}>{a.n}</b>):<b style={{background:color(r,week)}}>{group.length}</b>}</span></button>
 })}
 {!preview&&<div className="ah-zoom"><button onClick={()=>zoom(1)} aria-label="Zoom avant">+</button><button onClick={()=>zoom(-1)} aria-label="Zoom arrière">−</button><button onClick={()=>setView(null)} aria-label="Recentrer">◎</button></div>}
 <small><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a> · IGN Géoplateforme</small>
 </div>
 {!partners&&<p><span style={{color:'#7aefb9'}}>●</span> Victoires　<span style={{color:'#ffc36a'}}>●</span> Nuls　<span style={{color:'#ff889b'}}>●</span> Défaites　<span style={{color:'#b8c2d2'}}>●</span> Sans résultat</p>}
 </>
}
