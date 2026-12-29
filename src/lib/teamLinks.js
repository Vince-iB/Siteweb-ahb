// Adresses des fiches équipes : /equipes/n3f plutôt que /equipes/<identifiant>.
// Elles viennent du nom court réglé dans la Régie. Les anciens liens restent valables.
/** @param {string} [name] @returns {string} */
export const teamSlug=name=>String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
/** Deux équipes de même nom : chacune reçoit un complément stable.
 * @template {{id:string,name:string}} T @param {T[]} teams @returns {(T&{slug:string})[]} */
export function withTeamSlugs(teams){
 const count=new Map();for(const t of teams){const s=teamSlug(t.name);count.set(s,(count.get(s)||0)+1);}
 return teams.map(t=>{const s=teamSlug(t.name);return {...t,slug:!s?t.id:count.get(s)>1?s+'-'+t.id.slice(0,4):s};});
}
/** Équipe désignée par une adresse, courte ou ancienne.
 * @template {{id:string,name:string,slug?:string}} T @param {T[]} teams @param {string} key @returns {T|undefined} */
export function findTeam(teams,key){
 let k=String(key||'');try{k=decodeURIComponent(k);}catch{}
 const s=teamSlug(k);
 return teams.find(t=>t.id===k.toLowerCase())||teams.find(t=>t.slug===s)||(s?teams.find(t=>teamSlug(t.name)===s):undefined);
}
/** @param {{id:string,slug?:string|null}} team @returns {string} */
export const teamHref=team=>'/equipes/'+encodeURIComponent(team.slug||team.id);
