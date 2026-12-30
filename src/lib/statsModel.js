// Règles des statistiques anonymes : elles ne renvoient que des mots connus, jamais une adresse complète.
/** @param {string} referrer @param {string} host */
export function sourceOf(referrer,host){
 if(!referrer)return 'direct';
 let from;try{from=new URL(referrer).hostname.toLowerCase()}catch{return referrer.startsWith('android-app:')?'autre-site':'direct'}
 if(from===host.replace(/:\d+$/,''))return '';
 const is=/** @param {string} d */d=>from===d||from.endsWith('.'+d);
 if(/(^|\.)google\.[a-z.]+$/.test(from))return 'google';
 if(is('bing.com')||is('duckduckgo.com')||is('qwant.com')||is('ecosia.org')||/(^|\.)yahoo\./.test(from))return 'moteur';
 if(is('facebook.com')||is('fb.com')||is('messenger.com'))return 'facebook';
 if(is('instagram.com'))return 'instagram';
 if(is('whatsapp.com')||is('wa.me'))return 'whatsapp';
 if(is('ffhandball.fr'))return 'ffhandball';
 if(is('tiktok.com')||is('t.co')||is('x.com')||is('linkedin.com')||is('youtube.com')||is('snapchat.com'))return 'reseau';
 return 'autre-site';
}
/** Famille d'un lien qui quitte le site ; vide pour un lien interne. @param {string} href @param {string} host */
export function linkKind(href,host){
 let u;try{u=new URL(href,'https://'+host)}catch{return ''}
 if(u.protocol==='tel:')return 'telephone';
 if(u.protocol==='mailto:')return 'email';
 if(!/^https?:$/.test(u.protocol))return '';
 const h=u.hostname.toLowerCase(),is=/** @param {string} d */d=>h===d||h.endsWith('.'+d);
 if(u.host===host)return /\/agenda(\/|$)/.test(u.pathname)?'agenda':'';
 for(const name of ['instagram','facebook','tiktok','youtube','whatsapp'])if(is(name+'.com'))return name;
 if(is('wa.me'))return 'whatsapp';
 if(is('openstreetmap.org'))return '';
 if(is('billetweb.fr'))return 'billetweb';
 if(is('ffhandball.fr'))return 'ffhandball';
 if(is('waze.com')||(/(^|\.)google\./.test(h)&&/^\/maps/.test(u.pathname))||h.startsWith('maps.'))return 'itineraire';
 return 'autre';
}
/** Endroit du site où un partenaire est vu. `map` : valeur de data-stat-map, '' ou 'restauration'.
 * @param {string} path @param {string|boolean|null} [map] */
export function placeOf(path,map=null){
 if(map==='restauration')return 'restauration';
 if(typeof map==='string'||map)return 'carte';
 if(path==='/'||path==='/home2')return 'accueil';
 if(path==='/partenaires')return 'partenaires';
 if(path.startsWith('/partenaires/'))return 'fiche';
 if(path.startsWith('/equipes/'))return 'equipe';
 if(path.startsWith('/matchs/'))return 'match';
 return path.startsWith('/actualites/')?'article':'autre';
}
/** Jours écoulés depuis la dernière visite : « nouveau », un nombre, ou vide si l'appareil est déjà compté aujourd'hui.
 * La note gardée dans l'appareil est « première visite/dernière visite » ; elle repart de zéro après 13 mois, même pour un habitué.
 * @param {string|null} note @param {string} today */
export function visitorOf(note,today){
 const [first,last]=/^\d{4}-\d\d-\d\d\/\d{4}-\d\d-\d\d$/.test(note||'')?String(note).split('/'):['',''];
 const days=/** @param {string} d */d=>Math.round((Date.parse(today)-Date.parse(d))/864e5);
 if(!first||!(days(first)<=395)||!(days(last)>=0&&days(last)<=days(first)))return {gap:'nouveau',note:today+'/'+today};
 return days(last)===0?{gap:'',note:String(note)}:{gap:String(days(last)),note:first+'/'+today};
}
/** @param {unknown} raw */
export function cleanEvents(raw){
 if(!Array.isArray(raw))return [];
 const word={test:/** @param {unknown} v */v=>typeof v==='string'&&/^[a-z0-9-]{1,60}$/.test(v)};
 return raw.slice(0,80).filter(x=>x&&word.test(x.k)&&word.test(x.i)&&word.test(x.e)&&(x.p===undefined||word.test(x.p))).map(({k,i,e,p})=>p===undefined?{k,i,e}:{k,i,e,p});
}
