// Albums photos des équipes : seulement les photos déposées dans la Régie (« Galeries photos »). Celles des articles n'y entrent jamais seules (demande de Vince).
import {safeLink} from './sitePresentation';
import {teamHref} from './teamLinks.js';
/** @typedef {{url:string,alt?:string,caption?:string}} Photo */
/** @typedef {{id:string,name:string,category:string,family:string,href:string,photos:Photo[],date?:string}} Album */
/** @typedef {{id:string,slug:string,title:string,event_date?:string|null,gallery:string[],posts:{slug:string,title:string}[]}} ClubAlbum */
/** @typedef {{id:string,name:string,category?:string,photo_url?:string,gallery?:string[],slug?:string}} Team */
/** Photos d'une équipe, sans la photo collective ni doublon.
 * @param {Team} team @returns {Photo[]} */
export function teamPhotos(team){
 const own=(team.gallery||[]).map(url=>({url,alt:`${team.name} en photo`,caption:''}));
 return [...new Map(own.filter(p=>p.url&&safeLink(p.url,'')).map(p=>[p.url,p])).values()];
}
const families=[['club','La vie du club'],['seniors','Seniors'],['chasseurs','Chasseurs'],['eclaireurs','Éclaireurs'],['louveteaux','Louveteaux'],['loisirs','Loisirs'],['autres','Autres équipes']];
const plain=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const familyOf=t=>{const text=plain(t.category+' '+t.name);return ['loisirs','chasseurs','eclaireurs','louveteaux','seniors'].find(f=>text.includes(f.replace(/s$/,'')))||'autres';};
/** Un album par équipe qui a au moins une photo, photo collective en couverture.
 * @param {Team[]} teams @returns {Album[]} */
export function teamAlbums(teams){
 return teams.map(t=>{
  const group=t.photo_url&&safeLink(t.photo_url,'')?[{url:t.photo_url,alt:`Photo collective ${t.name}`,caption:''}]:[];
  const photos=[...group,...teamPhotos(t).filter(p=>p.url!==t.photo_url)];
  return {id:t.id,name:t.name,category:t.category||'',family:familyOf(t),href:teamHref(t),photos};
 }).filter(a=>a.photos.length);
}
/** Galeries libres (Loto, tournois, stages…), la plus récente d'abord. @param {ClubAlbum[]} list @returns {Album[]} */
export const clubAlbums=list=>list.map(a=>({id:a.id,name:a.title,category:'',family:'club',href:'/galerie/'+a.slug,date:a.event_date||'',photos:[...new Set(a.gallery)].filter(url=>safeLink(url,'')).map(url=>({url,alt:`${a.title} en photo`,caption:''}))})).filter(a=>a.photos.length);
/** Albums rangés par famille, dans l'ordre d'affichage. @param {Album[]} albums */
export const albumFamilies=albums=>families.map(([id,label])=>({id,label,albums:albums.filter(a=>a.family===id)})).filter(f=>f.albums.length);
/** Sélection du jour : une photo par équipe avant d'en reprendre une deuxième, différente chaque jour, la même pour tous.
 * @param {Album[]} albums @param {string} day AAAA-MM-JJ @param {number} count @returns {(Photo&{team:string,href:string})[]} */
export function dailyPhotos(albums,day,count){
 const n=Math.floor(Date.parse(day+'T12:00:00Z')/86400000)||0,out=[],at=albums.length?n%albums.length:0;
 const turn=[...albums.slice(at),...albums.slice(0,at)];
 for(let k=0;out.length<count&&turn.some(a=>k<a.photos.length);k++)
  for(const a of turn)if(k<a.photos.length&&out.length<count)out.push({...a.photos[(n+k)%a.photos.length],caption:a.name,team:a.name,href:a.href});
 return out;
}
const stored=/^(https:\/\/(?:regie-assets\.avignonhandball\.fr\/files\/[0-9a-f]{2}\/[0-9a-f]{64}|regie\.avignonhandball\.fr\/images\/selection\/[0-9a-f]{24})\/)(?:web\.webp|original\.\w+)$/;
/** Copie réduite (360 px) des images du serveur du club, quand elle existe. @param {string} url @returns {string} */
export const smallPhoto=url=>url.replace(stored,'$1thumb.webp');
/** @param {string} url @returns {string|undefined} */
export const photoSet=url=>stored.test(url)?`${smallPhoto(url)} 360w, ${url.replace(stored,'$1web.webp')} 1920w`:undefined;
/** Mur de la page Galerie : trois rangées, équipes mélangées, au moins sept photos par rangée quitte à en répéter.
 * Les photos choisies dans la Régie passent devant.
 * @param {Album[]} albums @param {{url:string,album:number,photo:number}[]} [first] @returns {{url:string,album:number,photo:number}[][]} */
export function wallRows(albums,first=[]){
 const all=first.map(({url,album,photo})=>({url,album,photo})),known=new Set(all.map(p=>p.url));for(let k=0;k<4;k++)albums.forEach((a,album)=>{if(a.photos[k]&&!known.has(a.photos[k].url))all.push({url:a.photos[k].url,album,photo:k});});
 if(!all.length)return [];
 const size=Math.min(12,Math.max(7,Math.ceil(all.length/3)));
 return [0,1,2].map(r=>Array.from({length:size},(_,i)=>all[(r*size+i+(all.length<3*size?r*2:0))%all.length]));
}
