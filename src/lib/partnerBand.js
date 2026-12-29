// Bande « Ils soutiennent le club » : même règle que les visuels de la Régie (smartPartnerIds),
// d'abord les partenaires liés à l'équipe, puis ceux du club, avec un tirage au hasard équilibré.
export const BAND_SIZE=6;
/** Tirage sans remise : plus la part est grande, plus le partenaire a de chances de sortir tôt.
 * @template {{id:string}} T @param {T[]} partners @param {(p:T)=>number} share @param {()=>number} random */
const draw=(partners,share,random)=>partners.map(p=>({p,rank:-Math.log(1-random())/share(p)})).sort((a,b)=>a.rank-b.rank).map(x=>x.p);
/**
 * `shares` vient de `ah_site_partner_rotation` : fréquence réglée dans la Régie, relevée pour les moins vus des 30 derniers jours.
 * Part nulle : partenaire réservé à ses équipes. Sans ces parts, chacun a la même chance.
 * @template {{id:string,logo_url?:string|null,team_refs?:string[]}} T
 * @param {T[]} partners @param {string|undefined} teamId @param {Record<string,number>|null|undefined} [shares] @param {number} [size] @param {()=>number} [random]
 * @returns {T[]}
 */
export function pickBand(partners,teamId,shares,size=BAND_SIZE,random=Math.random){
 const share=/** @param {T} p */p=>{const n=Number(shares?.[p.id]??1);return Number.isFinite(n)&&n>0?n:0};
 const shown=partners.filter(p=>p.logo_url),mine=shown.filter(p=>teamId&&p.team_refs?.includes(teamId)),club=shown.filter(p=>!mine.includes(p)&&share(p)>0);
 return [...draw(mine,p=>share(p)||1,random),...draw(club,share,random)].slice(0,size);
}
