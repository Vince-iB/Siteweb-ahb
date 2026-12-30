export const publicGroups=[['bureau','Bureau directeur'],['ca','Conseil d’Administration'],['coaches','Coachs'],['benevoles','Bénévoles']];
export function membersFor(people,section){const matches=people.filter(p=>p.section===section);const grouped=new Map();for(const p of matches){const key=p.staff_id||p.id;if(!grouped.has(key)){grouped.set(key,{...p,titles:p.role?[p.role]:[]});}else{const found=grouped.get(key);if(p.role&&!found.titles.includes(p.role))found.titles.push(p.role);if(!found.photo_url&&p.photo_url)found.photo_url=p.photo_url;}}return [...grouped.values()];}
export function trainingColor(f){if(/^#[0-9a-f]{6}$/i.test(f?.color||'')){const c=f.color;const rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const lum=rgb[0]*.299+rgb[1]*.587+rgb[2]*.114;return [c,lum>145?'#101d35':'#ffffff'];}const key=String(f?.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(key.includes('gimard'))return ['#e7efff','#173e78'];if(key.includes('brunet'))return ['#fff0bd','#795500'];if(key.includes('philippe'))return ['#e8ebef','#414955'];const colors=[['#e1f3eb','#226443'],['#f5e7ff','#73459b'],['#ffe9de','#9a411c'],['#dff4f8','#175f71']];const hash=[...String(f?.id||key)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0);return colors[hash%colors.length];}

// The administrative levels control layout, not public job titles.
export function publicTitles(titles){return [...new Set((titles||[]).map(t=>String(t).trim().replace(/\bcoach(?:s)?\s*(?:[·–—-]\s*)?(?:niveau|niv\.?)\s*[12]\b/gi,'Coach')).filter(t=>t&&!/^(?:niveau|niv\.?)\s*[12]$/i.test(t)))];}

/** Coachs licenciés dans un autre club : une carte par personne et par club, à part des « Coachs » d'Avignon. */
export const GUEST_SECTION='ententes',GUEST_TITLE='Coachs des ententes';
export const guestCoaches=people=>(people||[]).filter(p=>p.section===GUEST_SECTION&&p.club_name);

export function organisationRows(people,section){
 const keys=section==='coaches'?['coaches','coach1','coach2']: [section];
 const sorted=people.filter(p=>keys.includes(p.section)).map(p=>({...p,org_row:p.org_row??(p.section==='coach2'?2:1),sort_order:p.sort_order??0})).sort((a,b)=>a.org_row-b.org_row||a.sort_order-b.sort_order||String(a.name).localeCompare(String(b.name),'fr')||String(a.id).localeCompare(String(b.id)));
 const unique=new Map();
 for(const p of sorted){const key=p.staff_id||p.id;const member=unique.get(key);if(!member){unique.set(key,{...p,titles:p.role?[p.role]:[],team_refs:[...new Set(p.team_refs||[])]});continue;}if(p.role&&!member.titles.includes(p.role))member.titles.push(p.role);member.team_refs=[...new Set([...member.team_refs,...(p.team_refs||[])])];if(!member.photo_url&&p.photo_url)member.photo_url=p.photo_url;}
 const rows=new Map();for(const p of unique.values()){if(!rows.has(p.org_row))rows.set(p.org_row,[]);rows.get(p.org_row).push(p);}return [...rows].map(([row,members])=>({row,members}));
}
