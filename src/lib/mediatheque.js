// Médiathèque des équipes, gérée dans la Régie. La lecture publique dit sur quels matchs il y a quelque chose, jamais l'adresse.
/** @typedef {{matches:Record<string,{videos:number,photos:number}>,home:Record<string,string>}} VideoIndex */
/** @typedef {{title:string,description?:string|null,category:string,date:string,game?:{home?:string,away?:string}|null,items:{title?:string|null,type:string}[]}} Searchable */
/** @param {unknown} v @returns {VideoIndex} */
export function videoIndex(v){const o=/** @type {any} */(v),ok=/** @param {unknown} x */x=>!!x&&typeof x==='object';return {matches:ok(o?.matches)?o.matches:{},home:ok(o?.home)?o.home:{}};}
/** Ce qu'il y a pour un match, en toutes lettres ; vide s'il n'y a rien.
 * @param {{videos?:number,photos?:number}} m @returns {string} */
export const mediaLabel=m=>m.videos&&m.photos?'Vidéo et photos':m.videos?'Vidéo':m.photos?'Photos':'';
/** Page de la médiathèque, ouverte sur ce match. @param {string} id @returns {string} */
export const mediaHref=id=>'/mediatheque?match='+encodeURIComponent(id);
/** Code tapé ou gardé : texte court, sans signe invisible.
 * @param {unknown} v @returns {string} */
export const cleanCode=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,80):'';
/** @param {unknown} v @returns {boolean} */
export const isUuid=v=>typeof v==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(v);
/** Lien collé par un visiteur ; vide s'il n'est pas utilisable. @param {unknown} v @returns {string} */
export function cleanLink(v){if(typeof v!=='string')return '';const found=/https?:\/\/[^\s<>"]+/i.exec(v.trim()),text=found?found[0]:/^(www\.|m\.|youtu\.be\/|youtube\.com\/|facebook\.com\/|fb\.watch\/|drive\.google\.com\/)\S+$/i.test(v.trim())?'https://'+v.trim():'';
 try{const u=new URL(text);return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')&&!u.username&&text.length<=1000?text:'';}catch{return '';}}
/** @param {unknown} v @returns {string} */
const plain=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/** Recherche, date, catégorie et ordre : les mêmes filtres que l'ancienne médiathèque.
 * @template {Searchable} T @param {T[]} events @param {{text?:string,date?:string,category?:string,sort?:string}} f @returns {T[]} */
export function filterEvents(events,{text='',date='',category='',sort='desc'}){
 const needle=plain(text.trim());
 return events.filter(e=>(!needle||plain([e.title,e.description,e.category,e.game?.home,e.game?.away,...e.items.flatMap(i=>[i.title,i.type])].join(' ')).includes(needle))&&(!date||e.date===date)&&(!category||e.category===category))
  .sort((a,b)=>sort==='asc'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
}
