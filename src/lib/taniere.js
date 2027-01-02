// La Tanière : frise du club. Une année = une branche, une photo l'allonge.
export const FIRST_YEAR=1950
export const validYear=(y,now)=>Number.isInteger(y)&&y>=FIRST_YEAR&&y<=now
const plural=n=>n>1?'s':''
/** Réunit les photos par encadré (événement ou souvenir), avec sa vignette et son cadrage. */
export function frames(photos,events=[]){
 const known=new Map(events.map(e=>[e.id,e])),out=new Map()
 for(const p of photos){
  const e=known.get(p.event),id=e?e.id:p.id
  if(!out.has(id))out.set(id,{id,event:e?e.id:'',year:e?.year??p.year,title:e?.title||p.title,photos:[],cover:null,focus:`${e?.x??50}% ${e?.y??50}%`})
  out.get(id).photos.push(p)
 }
 for(const f of out.values())f.cover=f.photos.find(p=>p.id===known.get(f.event)?.cover)||f.photos[0]
 return [...out.values()]
}
/**
 * Une branche, encadré par encadré. Ceux rattachés au même événement passent en sous-branches de leur parent.
 * `groups` : encadré vers « recit:clé » ou « encadre:id ». Un seul niveau ; parent absent de l'année : encadré à part.
 */
export function branches(list,stories=[],groups={}){
 const key=f=>'encadre:'+f.id,all=new Set([...list.map(key),...stories.map(x=>'recit:'+x.key)])
 const parentOf=f=>{const p=Object.hasOwn(groups,f.id)?groups[f.id]:'';return p!==key(f)&&all.has(p)?p:''}
 const children=new Map(),free=[]
 for(const f of list){
  const p=parentOf(f),over=p.startsWith('encadre:')&&list.find(x=>key(x)===p)
  if(p&&!(over&&parentOf(over)))children.set(p,[...(children.get(p)||[]),f]);else free.push(f)
 }
 return [...free.map(f=>({key:key(f),frame:f,story:null})),...stories.map(x=>({key:'recit:'+x.key,frame:null,story:x}))].map(n=>({...n,children:children.get(n.key)||[]}))
}
export const photoCount=row=>row.frames.reduce((n,f)=>n+f.photos.length,0)
/** Années à afficher (repères du club, encadrés, autres années à marquer) et trous de plus de 4 ans entre deux. */
export function timeline(milestones,list,others=[]){
 const years=new Map(),at=y=>years.get(y)||years.set(y,{year:y,milestones:[],frames:[]}).get(y)
 for(const m of milestones){const y=Number(String(m.year||'').match(/\d{4}/)?.[0]);if(y)at(y).milestones.push(m.text)}
 for(const f of list)at(f.year).frames.push(f)
 others.forEach(at)
 const rows=[...years.values()].sort((a,b)=>a.year-b.year)
 return rows.map((r,i)=>({...r,gap:i&&r.year-rows[i-1].year>4?{from:rows[i-1].year,to:r.year}:null}))
}
/** Titre court tiré d'un repère du club : « Champion de France — accession » donne « Champion de France ». */
export function shortTitle(text){
 const t=String(text||'').split(/\s+[—–]\s+|\.\s/)[0].trim().replace(/\.$/,'')
 if(t.length<=60)return t
 // Jamais coupé au milieu d'un mot ni sur un petit mot : « les filles repartent en » devient « les filles repartent… ».
 let cut=t.slice(0,60).replace(/\s+\S*$/,'')
 while(/\s(?:et|ou|en|à|au|aux|de|du|des|d’|le|la|les|l’|un|une|pour|par|avec|dans|sur)$/i.test(cut))cut=cut.replace(/\s+\S*$/,'')
 return cut.replace(/[\s,;:]+$/,'').slice(0,59)+'…'
}
// Même moment si un titre contient l'autre : « Montée en Nationale 3 » couvre « 1ère montée en Nationale 3 ».
const same=(a,b)=>{const [x,y]=[a,b].map(t=>t.trim().toLowerCase());return x.includes(y)||y.includes(x)}
/** Encadrés déjà présents pour une année, puis repères du club qui n'ont pas encore de photo. */
export function choices(year,rows){
 const row=rows.find(r=>r.year===year),list=row?.frames.filter(f=>f.event)||[]
 return {frames:list,ideas:[...new Set((row?.milestones||[]).map(shortTitle))].filter(t=>t&&!list.some(f=>same(f.title,t)))}
}
/** Phrase affichée pendant la saisie : où les photos vont se placer. */
export function placement(year,rows,now,frame){
 if(!validYear(year,now))return ''
 if(frame)return `Direction « ${frame.title} », qui compte déjà ${frame.photos.length} photo${plural(frame.photos.length)}.`
 const row=rows.find(r=>r.year===year),n=row?.frames.length||0
 if(row)return n?`${year} est déjà sur la frise : une nouvelle feuille poussera sur sa branche.`:`${year} est déjà sur la frise : vous ouvrirez sa branche.`
 const before=rows.filter(r=>r.year<year).at(-1)?.year,after=rows.find(r=>r.year>year)?.year
 return `${year} n’est pas encore sur la frise : une nouvelle branche démarrera ${before&&after?`entre ${before} et ${after}`:before?`après ${before}`:after?`avant ${after}`:'ici'}.`
}
export const when=p=>p.precision==='day'&&p.date?new Date(p.date+'T12:00Z').toLocaleDateString('fr-FR',{dateStyle:'long',timeZone:'UTC'}):(p.precision==='about'?'vers ':'')+p.year
/** Date commune d'un encadré, ou son année si les photos ont des dates différentes. */
export const frameWhen=f=>{const d=[...new Set(f.photos.map(when))];return d.length===1?d[0]:String(f.year)}
const text=(v,max)=>{const s=String(v??'').trim();if(s.length>max)throw Error('Texte trop long.');return s}
/** Contrôle d'un dépôt avant de l'envoyer à la base, qui refait les mêmes vérifications. */
export function deposit(v,now=new Date().getFullYear()){
 const precision=['day','year','about'].includes(v.precision)?v.precision:'year',date=precision==='day'?String(v.date||''):null
 if(date!==null&&(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))))throw Error('Indiquez le jour exact, ou choisissez « L’année ».')
 const year=date?Number(date.slice(0,4)):Number(v.year)
 if(!validYear(year,now))throw Error(`Indiquez une date entre ${FIRST_YEAR} et ${now}.`)
 const title=text(v.title,60);if(!title)throw Error('Donnez un titre.')
 if(v.consent!==true&&v.consent!=='yes')throw Error('Confirmez l’accord des personnes photographiées.')
 const event=String(v.event||'')
 if(event&&!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(event))throw Error('Encadré inconnu.')
 return {p_year:year,p_date:date,p_precision:precision,p_title:title,p_anecdote:text(v.anecdote,600),p_author:text(v.author,40),p_consent:true,...(event&&{p_event:event})}
}
