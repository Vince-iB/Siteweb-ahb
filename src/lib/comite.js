// Page du comité Vaucluse : règles sans affichage. Aucun nom ici : les sélectionnés se saisissent dans la Régie
// (La Tanière, « Textes et dates ») et arrivent avec les contenus de La Tanière.
const list=v=>Array.isArray(v)?v:[],str=v=>typeof v==='string'?v.trim():typeof v==='number'?String(v):''
const picture=v=>/^(https:\/\/|\/(?!\/))[^\s"\\]+$/.test(str(v))?str(v):''
/** Première génération cherchée : celle de 1982, qui jouait les Intercomités en 1995-1996. */
export const FIRST_BORN=1982
/** Sujet des réponses envoyées depuis la page, reconnu par la Régie. */
export const TOPIC='selection-vaucluse'
/** L'année où une génération joue les Intercomités : la saison de ses 14 ans. */
export const seasonOf=born=>`${born+13}-${born+14}`
/** Dernière génération déjà entrée en sélection : 11 ans dans l'année où la saison commence. */
export const lastBorn=(year,month)=>(month>=9?year:year-1)-11
/** Haut de l'arbre : la génération qui joue les Intercomités cette saison (nés en 2013 pour 2026-2027). Une plus jeune s'ajoute dès qu'un nom est saisi. */
export const topBorn=last=>last-2
/** Contenus saisis dans la Régie. Tout ce qui est incomplet est ignoré.
 * @returns {{players:Player[],facts:{born:number,text:string}[],photos:TeamPhoto[],ring:{count:number,turn:number},guides:{name:string,role:string[],photo:string}[]}} */
export function selectionContent(raw){
 const c=raw&&typeof raw==='object'?raw:{},guide=g=>str(g?.name)?{name:str(g.name),role:str(g.role).split(/,\s*/).filter(Boolean),photo:picture(g.photo)}:null
 return {
  players:list(c.selection).filter(p=>str(p?.name)&&Number(p.born)).map((p,i)=>({key:str(p.key)||'p'+i,name:str(p.name),born:Number(p.born),side:p.side==='F'?'F':'M',photo:picture(p.photo),note:str(p.note),check:p.check===true})),
  facts:list(c.selectionFaits).filter(f=>str(f?.text)&&Number(f.born)).map(f=>({born:Number(f.born),text:str(f.text)})),
  photos:list(c.selectionPhotos).filter(p=>picture(p?.photo)).map(p=>({born:Number(p.born)||0,url:picture(p.photo),caption:str(p.caption),ring:p.ring!==false})),
  ring:{count:Math.min(10,Math.max(3,Math.round(Number(c.selectionAnneau?.count))||7)),turn:TURN[c.selectionAnneau?.speed]||TURN.normale},
  // Les deux responsables, garçons puis filles : même présentation.
  guides:[guide(c.comite),guide(c.comiteFilles)].filter(g=>!!g),
 }
}
/** @typedef {{key:string,name:string,born:number,side:'F'|'M',photo:string,note:string,check:boolean}} Player */
/** Photo de groupe. `born` à 0 : année inconnue, elle tourne dans le bandeau sans être rattachée à une branche.
 * @typedef {{born:number,url:string,caption:string,ring:boolean}} TeamPhoto */
/** @typedef {{born:number,season:string,year:number,now:boolean,girls:Player[],boys:Player[],facts:string[],photos:TeamPhoto[]}} Generation */
/** @typedef {{from:number,to:number}} Gap */
/** L'arbre, de la dernière génération (en haut) à la première : une branche par génération connue, un trou entre deux.
 * @param {ReturnType<typeof selectionContent>} content @param {number} last @returns {({gap:Gap,born?:undefined}|(Generation&{gap?:undefined}))[]} */
export function generations({players,facts,photos},last){
 const by=new Map(),at=born=>by.get(born)||by.set(born,{born,season:seasonOf(born),year:born+14,now:born>=topBorn(last),girls:[],boys:[],facts:[],photos:[]}).get(born)
 for(const p of players)at(p.born)[p.side==='F'?'girls':'boys'].push(p)
 for(const f of facts)at(f.born).facts.push(f.text)
 for(const p of photos)if(p.born)at(p.born).photos.push(p)
 at(topBorn(last))
 const out=[],rows=[...by.values()].sort((a,b)=>a.born-b.born);let next=Math.min(FIRST_BORN,rows[0].born)
 for(const r of rows){if(r.born>next)out.push({gap:{from:next,to:r.born-1}});out.push(r);next=r.born+1}
 return out.reverse()
}
/** Durée d'un tour de l'anneau, en secondes, selon la vitesse choisie dans la Régie. */
const TURN={lente:84,normale:56,rapide:36}
/** Largeur des photos selon leur nombre : les réglages de comite.css sont calculés pour sept. */
export const ringScale=n=>n>1?Math.min(1.15,Math.sin(Math.PI/n)/Math.sin(Math.PI/7)):1.15
/** L'anneau : les photos de la sélection cochées dans la Régie, dans l'ordre. Aucune : des photos de jeunes du club, jamais un écusson.
 * @param {{image:string,title:string,anecdote:string}[]} photos @param {ReturnType<typeof selectionContent>} content
 * @returns {{photos:{url:string,caption:string}[],turn:number}} */
export function ringPhotos(photos,{photos:own,ring}){
 const mine=own.filter(p=>p.ring).map(p=>({url:p.url,caption:[p.born&&`Génération ${p.born}`,p.caption].filter(Boolean).join(' : ')}))
 const good=photos.filter(p=>!/logo|écusson/i.test(p.title)),young=good.filter(p=>/-\s?1[0-8]\b|\bU1[0-8]\b|babyhand|Guigou/i.test(p.title+' '+p.anecdote))
 const all=mine.length?mine:[...young,...good].map(p=>({url:p.image,caption:p.title}))
 return {photos:all.filter((p,i)=>all.findIndex(x=>x.url===p.url)===i).slice(0,ring.count),turn:ring.turn}
}
/** Message envoyé au club, relu dans la Régie avec les réponses de La Tanière. */
export function selectionReply(v,last){
 const name=str(v.name),born=Number(v.born),more=str(v.more),author=str(v.author)
 if(!name||name.length>80)throw Error('Écrivez le prénom et le nom du joueur ou de la joueuse.')
 if(!['F','M'].includes(v.side))throw Error('Choisissez fille ou garçon.')
 if(!Number.isInteger(born)||born<1960||born>last)throw Error(`Indiquez une année de naissance entre 1960 et ${last}.`)
 if(more.length>600)throw Error('Votre souvenir est trop long : 600 caractères au maximum.')
 if(author.length>40)throw Error('Votre prénom est trop long.')
 return {topic:TOPIC,body:`${name}, ${v.side==='F'?'fille':'garçon'}, génération ${born}.${more?'\n'+more:''}`,author}
}
