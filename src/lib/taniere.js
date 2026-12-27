// La Tanière : frise du club. Une année = une branche, une photo l'allonge.
export const FIRST_YEAR=1950
export const validYear=(y,now)=>Number.isInteger(y)&&y>=FIRST_YEAR&&y<=now
const plural=n=>n>1?'s':''
/** Années à afficher (repères du club, photos, cartes postales) et trous de plus de 4 ans entre deux. */
export function timeline(milestones,photos,cards=[]){
 const years=new Map(),at=y=>years.get(y)||years.set(y,{year:y,milestones:[],photos:[],cards:[]}).get(y)
 for(const m of milestones){const y=Number(String(m.year||'').match(/\d{4}/)?.[0]);if(y)at(y).milestones.push(m.text)}
 for(const p of photos)at(p.year).photos.push(p)
 for(const c of cards)at(c.year).cards.push(c)
 const rows=[...years.values()].sort((a,b)=>a.year-b.year)
 return rows.map((r,i)=>({...r,gap:i&&r.year-rows[i-1].year>4?{from:rows[i-1].year,to:r.year}:null}))
}
/** Phrase affichée pendant la saisie : où la photo va se placer. */
export function placement(year,rows,now){
 if(!validYear(year,now))return ''
 const row=rows.find(r=>r.year===year),n=row?.photos.length||0
 if(row)return n?`${year} a déjà ${n} photo${plural(n)} : la vôtre s’ajoutera sur la même branche.`:`${year} est déjà sur la frise : votre photo sera la première de sa branche.`
 const before=rows.filter(r=>r.year<year).at(-1)?.year,after=rows.find(r=>r.year>year)?.year
 return `${year} n’est pas encore sur la frise : une nouvelle branche démarrera ${before&&after?`entre ${before} et ${after}`:before?`après ${before}`:after?`avant ${after}`:'ici'}.`
}
export const when=p=>p.precision==='day'&&p.date?new Date(p.date+'T12:00Z').toLocaleDateString('fr-FR',{dateStyle:'long',timeZone:'UTC'}):(p.precision==='about'?'vers ':'')+p.year
const text=(v,max)=>{const s=String(v??'').trim();if(s.length>max)throw Error('Texte trop long.');return s}
/** Contrôle d'un dépôt avant de l'envoyer à la base, qui refait les mêmes vérifications. */
export function deposit(v,now=new Date().getFullYear()){
 const precision=['day','year','about'].includes(v.precision)?v.precision:'year',date=precision==='day'?String(v.date||''):null
 if(date!==null&&(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))))throw Error('Indiquez le jour exact, ou choisissez « L’année ».')
 const year=date?Number(date.slice(0,4)):Number(v.year)
 if(!validYear(year,now))throw Error(`Indiquez une date entre ${FIRST_YEAR} et ${now}.`)
 const title=text(v.title,60);if(!title)throw Error('Donnez un titre à la photo.')
 if(v.consent!==true&&v.consent!=='yes')throw Error('Confirmez l’accord des personnes photographiées.')
 return {p_year:year,p_date:date,p_precision:precision,p_title:title,p_anecdote:text(v.anecdote,600),p_author:text(v.author,40),p_consent:true}
}
