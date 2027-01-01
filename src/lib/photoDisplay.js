// Réglages « Affichage sur le site » de la Régie (Galeries photos) : `ah_site_settings`, ligne `gallery`.
/** @typedef {{picks:string[],count:number,speed:'lente'|'normale'|'rapide'}} PhotoDisplay */
/** Durées multipliées par ce nombre. */
export const paces={lente:1.5,normale:1,rapide:.65};
/** @param {any} v @returns {PhotoDisplay} */
export const photoDisplay=v=>({picks:Array.isArray(v?.picks)?v.picks.filter((/** @type {any} */u)=>typeof u==='string').slice(0,15):[],count:Math.min(15,Math.max(3,Math.round(Number(v?.count))||9)),speed:v?.speed==='lente'||v?.speed==='rapide'?v.speed:'normale'});
/** Photos choisies encore en ligne, dans l'ordre du choix : une photo retirée de sa galerie disparaît partout.
 * @param {import('./teamAlbums').Album[]} albums @param {string[]} picks */
export const pickedPhotos=(albums,picks)=>picks.flatMap(url=>{const album=albums.findIndex(a=>a.photos.some(p=>p.url===url)),a=albums[album];if(!a)return [];const photo=a.photos.findIndex(p=>p.url===url);return [{...a.photos[photo],caption:a.name,team:a.name,href:a.href,album,photo}];});
