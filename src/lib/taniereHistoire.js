// La Tanière, partie histoire : règles sans affichage.
export const START=1968
const list=v=>Array.isArray(v)?v:[],str=v=>typeof v==='string'?v:typeof v==='number'?String(v):''
/** Contenus saisis dans la Régie (La Tanière, « Textes et dates »). Tout ce qui est incomplet est ignoré. */
export function pageContent(raw){
 const c=raw&&typeof raw==='object'?raw:{},t=c.textes||{}
 const part=k=>({show:t[k]?.show!==false,title:str(t[k]?.title),text:str(t[k]?.text)})
 return {
  textes:{intro:str(t.intro),recits:part('recits'),enigmes:part('enigmes'),jeu:part('jeu'),mur:part('mur')},
  dates:list(c.dates).filter(d=>str(d?.year)&&str(d.text)).map(d=>({year:str(d.year),text:str(d.text),major:d.major===true,check:d.check===true})),
  recits:list(c.recits).filter(r=>str(r?.key)&&str(r.title)).map(r=>({key:str(r.key),when:str(r.when),card:str(r.card).trim(),title:str(r.title),body:str(r.body).split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),source:str(r.source),check:r.check===true})),
  groupes:Object.fromEntries(Object.entries(c.groupes&&typeof c.groupes==='object'?c.groupes:{}).filter(([,p])=>/^(recit|encadre):./.test(str(p)))),
  enigmes:list(c.enigmes).filter(e=>str(e?.key)&&str(e.title)).map(e=>({key:str(e.key),title:str(e.title),body:str(e.body)})),
  questions:list(c.questions).filter(q=>str(q?.text)&&Number(q.year)&&list(q.wrong).length===2).map(q=>({text:str(q.text),year:Number(q.year),options:[Number(q.year),...q.wrong.map(Number)].sort((a,b)=>a-b),after:str(q.after)})),
  videos:list(c.videos).filter(v=>str(v?.title)&&/^https:\/\//.test(str(v.href))).map(v=>({year:Number(v.year),title:str(v.title),detail:str(v.detail),href:str(v.href)})),
  presidents:list(c.presidents).filter(p=>str(p?.name)&&Number(p.from)).map(p=>({name:str(p.name),role:str(p.role)||'Président',from:Number(p.from),to:Number(p.to)||null,photo:/^(https:\/\/|\/(?!\/))[^\s"\\]+$/.test(str(p.photo))?str(p.photo):'',check:p.check===true})).sort((a,b)=>a.from-b.from),
 }
}
/** « 1968-2004 », « dès 2012 » quand la fin n'est pas connue ou que le mandat est en cours. */
export const mandate=p=>p.to&&p.to!==p.from?`${p.from}-${p.to}`:p.to?String(p.from):`dès ${p.from}`
/** Initiales affichées tant que la photo manque. */
export const initials=name=>name.split(/\s+/).filter(Boolean).map(w=>w[0].toUpperCase()).filter((_,i,a)=>i===0||i===a.length-1).join('')
/** Page Projet club : les grandes dates seulement, jamais une date à confirmer. */
export const majorDates=dates=>dates.filter(d=>d.major&&!d.check).map(({year,text})=>({year,text}))
/** La Tanière : toutes les dates, avec leurs doutes. */
export const allDates=dates=>dates.map(d=>({year:d.year,text:d.text+(d.check?' (à confirmer)':'')}))
/** Une empreinte par année : photo retrouvée, histoire connue, ou rien encore. */
export function paws(rows,now){
 const by=new Map(rows.map(r=>[r.year,r]))
 return Array.from({length:Math.max(0,now-START+1)},(_,i)=>{const year=START+i,r=by.get(year),photos=r?r.frames.reduce((n,f)=>n+f.photos.length,0):0;return {year,photos,state:photos?'photo':r?'known':'empty'}})
}
export const ROLES=['Joueuse ou joueur','Coach','Bénévole','Parent']
export const NETWORKS=['Facebook','Instagram','LinkedIn']
/** Profil public, à partir d'un lien collé ou d'un nom. Le lien rendu est toujours reconstruit. */
export function profile(network,value){
 const v=String(value??'').trim();if(!NETWORKS.includes(network)||!v)return ''
 const bad=()=>Error(network==='Instagram'?'Écrivez votre nom Instagram, par exemple @prenom.nom.':`Collez le lien de votre profil ${network}.`)
 const site=network.toLowerCase()+'.com',isLink=/^(https?:\/\/|www\.|m\.|[a-z]+\.com\/)/i.test(v)
 let name=v.replace(/^@/,'')
 if(isLink){
  let u;try{u=new URL(/^https?:/i.test(v)?v:'https://'+v)}catch{throw bad()}
  if(u.hostname!==site&&!u.hostname.endsWith('.'+site))throw bad()
  if(network==='Facebook'&&u.pathname.replace(/\/$/,'')==='/profile.php'){const id=u.searchParams.get('id')||'';if(!/^\d{5,20}$/.test(id))throw bad();return 'https://www.facebook.com/profile.php?id='+id}
  const parts=u.pathname.split('/').filter(Boolean)
  if(network==='LinkedIn'&&parts.shift()!=='in')throw bad()
  if(parts.length!==1)throw bad()
  name=parts[0]
 }else if(network==='LinkedIn')throw bad()
 if(!{Facebook:/^[A-Za-z0-9.]{3,60}$/,Instagram:/^[A-Za-z0-9._]{1,30}$/,LinkedIn:/^[A-Za-z0-9%_-]{2,150}$/}[network].test(name))throw bad()
 return `https://www.${site}/${network==='LinkedIn'?'in/':''}${name}`
}
/** Réseau d'un lien du mur ; vide si le lien n'est pas un profil attendu. */
export const networkOf=url=>NETWORKS.find(n=>String(url||'').startsWith(`https://www.${n.toLowerCase()}.com/`))||''
/** Contrôle d'une patte posée sur le mur, refait par la base. Une seule année suffit. */
export function wallEntry(v,now=new Date().getFullYear()){
 const name=String(v.name??'').trim(),role=ROLES.includes(v.role)?v.role:ROLES[0]
 let from=Number(v.from),to=String(v.to??'').trim()?Number(v.to):from
 if(!name||name.length>40)throw Error('Écrivez votre prénom.')
 for(const y of [from,to])if(!Number.isInteger(y)||y<1950||y>now)throw Error(`Indiquez des années entre 1950 et ${now}.`)
 if(from>to)[from,to]=[to,from]
 // Un réseau coché attend son identifiant ; les liens gardent toujours l'ordre de NETWORKS.
 const ids=v.profiles&&typeof v.profiles==='object'?v.profiles:{},contacts=[]
 for(const n of NETWORKS)if(typeof ids[n]==='string'){const url=profile(n,ids[n]);if(!url)throw Error(`Indiquez votre profil ${n}, ou décochez-le.`);contacts.push(url)}
 if(contacts.length&&v.agree!==true)throw Error('Acceptez que vos profils soient visibles, ou décochez-les.')
 return {name,role,from,to,contacts}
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
