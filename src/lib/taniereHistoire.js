// La Tanière, partie histoire : règles sans affichage.
export const START=1968
const yearOf=m=>Number(String(m.year||'').match(/\d{4}/)?.[0])||0
/** Repères de la Régie, complétés par ceux du code pour les années qu'elle ne couvre pas. */
export function mergeReperes(club,extra){
 const have=new Set(club.map(yearOf))
 return [...club,...extra.filter(m=>!have.has(yearOf(m))).map(m=>({year:m.year,text:m.text+(m.check?' (à confirmer)':'')}))]
}
/** Une empreinte par année : photo retrouvée, histoire connue, ou rien encore. */
export function paws(rows,now){
 const by=new Map(rows.map(r=>[r.year,r]))
 return Array.from({length:Math.max(0,now-START+1)},(_,i)=>{const year=START+i,r=by.get(year),photos=r?r.frames.reduce((n,f)=>n+f.photos.length,0):0;return {year,photos,state:photos?'photo':r?'known':'empty'}})
}
export const ROLES=['Joueuse ou joueur','Coach','Bénévole','Parent']
/** Contrôle d'une patte posée sur le mur, refait par la base. */
export function wallEntry(v,now=new Date().getFullYear()){
 const name=String(v.name??'').trim(),role=ROLES.includes(v.role)?v.role:ROLES[0]
 let from=Number(v.from),to=Number(v.to)
 if(!name||name.length>40)throw Error('Écrivez votre prénom.')
 for(const y of [from,to])if(!Number.isInteger(y)||y<1950||y>now)throw Error(`Indiquez des années entre 1950 et ${now}.`)
 if(from>to)[from,to]=[to,from]
 return {name,role,from,to}
}
/** Qui était là en même temps. */
export const together=(me,wall)=>wall.filter(p=>p.from<=me.to&&p.to>=me.from)
/** Contrôle d'une réponse à une énigme ou d'un détail sur un récit. */
export function reply(v){
 const topic=String(v.topic??''),body=String(v.body??'').trim(),author=String(v.author??'').trim()
 if(!/^[a-z0-9-]{1,40}$/.test(topic))throw Error('Sujet inconnu.')
 if(!body||body.length>1000)throw Error('Écrivez ce que vous savez, en 1000 caractères maximum.')
 if(author.length>40)throw Error('Prénom trop long.')
 return {topic,body,author}
}
/** Cinq questions tirées au sort. */
export function draw(list,n=5,random=Math.random){
 const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a.slice(0,n)
}
