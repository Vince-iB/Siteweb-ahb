// Vidéos et photos des matchs, gérées dans la Régie. La lecture publique dit où il y en a, jamais leur adresse.
/** @typedef {{matches:Record<string,{videos:number,photos:number}>,teams:Record<string,number>}} VideoIndex */
/** @param {unknown} v @returns {VideoIndex} */
export function videoIndex(v){const o=/** @type {any} */(v);return {matches:o?.matches&&typeof o.matches==='object'?o.matches:{},teams:o?.teams&&typeof o.teams==='object'?o.teams:{}};}
/** Ce que dit l'icône d'un match ; vide s'il n'y a rien.
 * @param {{videos?:number,photos?:number}} m @returns {string} */
export const mediaLabel=m=>m.videos?'Vidéo':m.photos?'Photos':'';
/** Code tapé ou gardé : texte court, sans signe invisible.
 * @param {unknown} v @returns {string} */
export const cleanCode=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,80):'';
export const isUuid=v=>typeof v==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(v);
/** Nom d'un bouton. @param {{title?:string|null,kind:string}} item @returns {string} */
export const itemLabel=item=>item.title?.trim()||(item.kind==='photo'?'Voir les photos':'Voir la vidéo');
