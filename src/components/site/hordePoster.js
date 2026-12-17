import {bilan,trips} from '../../lib/horde.js'
import {fit,project} from './Atlas'
async function image(src){
 if(!src)return null
 const i=new Image();i.crossOrigin='anonymous';i.src=src
 try{await Promise.race([i.decode(),new Promise((_,fail)=>setTimeout(fail,4000))]);return i}catch{return null}
}
export async function poster({list,label,week,logo}){
 const c=document.createElement('canvas');c.width=1080;c.height=1350
 const ctx=c.getContext('2d'),gold='#ffcf45',white='#ffffff',ink='#081f45'
 const bg=ctx.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,ink);bg.addColorStop(1,'#184789')
 ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350)
 function text(s,x,y,size,color=white,max=930){
  ctx.fillStyle=color;ctx.font='900 '+size+'px Arial, sans-serif';ctx.fillText(String(s),x,y,max)
 }
 const pts=list.filter(r=>r.xy),t=trips(list),s=bilan(list)
 const icons=await Promise.all([image(logo),...pts.map(r=>image(r.crest))])
 if(icons[0])ctx.drawImage(icons[0],850,48,150,150)
 text('AVIGNON HANDBALL',66,104,34,gold)
 text(label.toUpperCase(),66,171,47)
 text(week?'SUR LES TRACES DE LA HORDE':'LE BILAN DU WEEK-END',62,305,79,white)
 ctx.fillStyle=gold;ctx.fillRect(65,345,950,6)
 if(week){
  if(pts.length){
   const v=fit(pts.flatMap(r=>[r.xy,r.origin].filter(Boolean)),920,560)
   function pos(p){const [x,y]=project(p,v.z);return [540+x-v.x,670+y-v.y]}
   for(const r of pts)if(r.line?.length){
    ctx.strokeStyle=gold;ctx.lineWidth=5;ctx.beginPath()
    r.line.forEach((p,i)=>{const [x,y]=pos(p);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.stroke()
   }
   const placed=[]
   function badge(p,img,label){
    const [x,y]=pos(p)
    if(placed.some(([a,b])=>Math.hypot(a-x,b-y)<76))return
    placed.push([x,y]);ctx.fillStyle=white;ctx.beginPath();ctx.arc(x,y,40,0,Math.PI*2);ctx.fill()
    if(img)ctx.drawImage(img,x-29,y-29,58,58);else text(label,x-30,y+8,17,ink,60)
   }
   const start=pts.find(r=>r.origin)?.origin
   if(start)badge(start,icons[0],'AVIGNON')
   pts.forEach((r,i)=>badge(r.xy,r.away?icons[i+1]:icons[0],r.city||r.name))
  }else text('Lieux à confirmer',65,660,56)
  text(list.length+' RENCONTRES  /  '+pts.length+' LOCALISÉES',65,1020,43)
  text(t.known?Math.round(t.km)+' KM A/R':'DISTANCE À CONFIRMER',65,1125,75,gold)
  text(t.known+' / '+t.n+' déplacements chiffrés · Tracés IGN Géoplateforme',65,1190,28)
 }else{
  ;[[s.win,'VICTOIRES'],[s.draw,'NULS'],[s.loss,'DÉFAITES']].forEach(([v,k],i)=>{
    text(v,65+i*330,580,164,gold,300);text(k,65+i*330,647,39,white,300)
  })
  text(s.scored+' BUTS MARQUÉS',65,820,75)
  text(s.against+' BUTS ENCAISSÉS',65,920,75)
  if(s.n)text(Math.round(100*s.win/s.n)+' % DE VICTOIRES',65,1060,61,gold)
  text(s.n+' résultats sur '+list.length+' rencontres',65,1160,36)
 }
 text('LA FORCE D’UN CLAN',65,1290,36,gold)
 const a=document.createElement('a');a.download=(week?'carte':'bilan')+'-avignon-handball.png';const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
 if(!blob)throw Error('PNG non disponible')
 a.href=URL.createObjectURL(blob)
 document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
