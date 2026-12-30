// VERSION D'ESSAI SEULEMENT, à ne jamais fusionner : photos déjà présentes sur le site, réparties au hasard pour juger la mise en page.
const f=n=>'/images/finale-2016/2016-06-18-finale-'+n+'.jpg';
const all=[f('9-photo-champions'),f('8-podium'),f('6-echauffement'),f('7-supporters'),f('5-vestiaire'),f('4-tribune'),f('3-arrivee-halle'),f('1-gare-depart'),f('2-depart-hotel'),'/images/Equipe-N3.jpg','/images/WhatsApp-Image-2026-09-16-at-07.45.31.jpeg','/images/WhatsApp-Image-2026-09-16-at-08.26.31.jpeg'];
export const ESSAI=process.env.VERCEL_ENV!=='production';
/** @param {string[]} own @param {number} i @returns {string[]} */
export const essaiGallery=(own,i)=>own.length||!ESSAI||i%5===4?own:[...all.slice(i*5%all.length),...all.slice(0,i*5%all.length)].slice(0,i===0?12:[9,4,7,3,6,2][i%6]);
