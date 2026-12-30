// Parcours et confort de lecture : règles, sans écran. Uniquement des tranches et des noms de page, jamais une valeur propre à un visiteur.
/** Temps passé devant la page. @param {number} ms */
export const timeBucket=ms=>'t'+([10e3,30e3,60e3,180e3].filter(x=>ms>=x).length+1);
/** Part de la page descendue. @param {number} part */
export const depthBucket=part=>'d'+([.25,.5,.75].filter(x=>part>=x).length+1);
/** Seuils publics de Google : bon, moyen, mauvais. @type {Record<string,[number,number]>} */
const VITALS={v:[2500,4000],i:[200,500],s:[.1,.25]};
/** v : affichage, i : réaction au toucher, s : éléments qui bougent. @param {string} kind @param {number} value */
export const vital=(kind,value)=>kind+(value<=VITALS[kind][0]?1:value<=VITALS[kind][1]?2:3);
/** @param {string|null} v Nom d'un lien suivi : ?via=affiche-loto */
export const campaign=v=>/^[a-z0-9][a-z0-9-]{0,39}$/.test(v||'')?String(v):'';
const METRIC=/^(t[1-5]|d[1-4]|[vis][1-3]|agace|erreur|introuvable)$/,WORD=/^[a-zA-Z0-9_-]{1,40}$/,SOURCE=/^@[a-z-]{1,20}$/;
/** @param {unknown} raw @returns {Record<string,string>[]} */
export function cleanExperience(raw){
 if(!Array.isArray(raw))return [];
 const page=/** @param {unknown} v */v=>typeof v==='string'&&v.startsWith('/')&&v.length<=200;
 return raw.slice(0,60).flatMap(x=>{
  if(!x||typeof x!=='object')return [];
  if(x.k==='flow'&&(page(x.a)||typeof x.a==='string'&&SOURCE.test(x.a))&&page(x.b)&&x.a!==x.b)return [{k:'flow',a:x.a,b:x.b}];
  if(x.k==='page'&&page(x.p)&&typeof x.m==='string'&&METRIC.test(x.m)&&['mobile','desktop'].includes(x.d))return [{k:'page',p:x.p,m:x.m,d:x.d}];
  if(x.k==='champ'&&typeof x.f==='string'&&WORD.test(x.f)&&typeof x.q==='string'&&WORD.test(x.q))return [{k:'champ',f:x.f,q:x.q}];
  if(x.k==='via'&&typeof x.i==='string'&&campaign(x.i))return [{k:'via',i:x.i}];
  if(x.k==='expo'&&typeof x.i==='string'&&/^[a-f0-9-]{36}$/.test(x.i)&&typeof x.n==='string'&&/^[1-9]\d{0,2}$/.test(x.n))return [{k:'expo',i:x.i,n:x.n}];
  return [];
 });
}
