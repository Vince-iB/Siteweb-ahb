// Adresses lisibles : /equipes/n3f, /partenaires/century-21, /activites/babyhand, /matchs/n3m-martigues-33af77.
// Elles viennent des noms réglés dans la Régie. Les anciens liens, avec l'identifiant, restent valables.
/** @param {string} [name] @returns {string} */
export const teamSlug=name=>String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
/** Équipes ou partenaires. Deux de même nom : chacune reçoit un complément stable.
 * @template {{id:string,name:string}} T @param {T[]} teams @returns {(T&{slug:string})[]} */
export function withTeamSlugs(teams){
 const count=new Map();for(const t of teams){const s=teamSlug(t.name);count.set(s,(count.get(s)||0)+1);}
 return teams.map(t=>{const s=teamSlug(t.name);return {...t,slug:!s?t.id:count.get(s)>1?s+'-'+t.id.slice(0,4):s};});
}
/** Équipe, partenaire ou activité désigné par une adresse, courte ou ancienne.
 * @template {{id:string,name:string,slug?:string}} T @param {T[]} teams @param {string} key @returns {T|undefined} */
export function findTeam(teams,key){
 let k=String(key||'');try{k=decodeURIComponent(k);}catch{}
 const s=teamSlug(k);
 return teams.find(t=>t.id===k.toLowerCase())||teams.find(t=>t.slug===s)||(s?teams.find(t=>teamSlug(t.name)===s):undefined);
}
/** @param {{id:string,slug?:string|null}} team @returns {string} */
export const teamHref=team=>'/equipes/'+encodeURIComponent(team.slug||team.id);
/** @param {{id?:string,slug?:string|null}} p @returns {string} */
export const partnerHref=p=>'/partenaires/'+encodeURIComponent(p.slug||p.id||'');
/** @param {{id:string,slug?:string|null}} a @returns {string} */
export const activityHref=a=>'/activites/'+encodeURIComponent(a.slug||a.id);
/** Équipe, adversaire et début de l'identifiant. Ce dernier seul désigne le match : un report ou un nom corrigé ne casse aucun lien.
 * @template {{id:string,team_id:string,team_side?:string,home_name:string,away_name:string}} T
 * @param {T[]} matches @param {{id:string,name:string}[]} teams @returns {(T&{slug:string})[]} */
export function withMatchSlugs(matches,teams){
 const names=new Map(teams.map(t=>[t.id,t.name]));
 return matches.map(m=>{
  const rival=m.team_side==='home'?m.away_name:m.team_side==='away'?m.home_name:m.home_name+' '+m.away_name;
  return {...m,slug:[teamSlug(names.get(m.team_id)).slice(0,30),teamSlug(rival),m.id.slice(0,6)].filter(Boolean).join('-')};
 });
}
/** @template {{id:string,slug?:string}} T @param {T[]} matches @param {string} key @returns {T|undefined} */
export function findMatch(matches,key){
 const k=String(key||'').toLowerCase(),tail=k.match(/(?:^|-)([0-9a-f]{6})$/)?.[1];
 return matches.find(m=>m.id===k)||matches.find(m=>m.slug===k)||(tail?matches.find(m=>m.id.startsWith(tail)):undefined);
}
/** Paramètres d'une page, à conserver quand on renvoie vers l'adresse lisible.
 * @param {Record<string,string|string[]|undefined>} q @returns {string} */
export function queryString(q){const s=new URLSearchParams();for(const [k,v] of Object.entries(q))for(const x of [v??[]].flat())s.append(k,x);return s.size?'?'+s:'';}
