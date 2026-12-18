export const weekdays=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
export const currentSeason=(d=new Date())=>{const y=d.getFullYear()-(d.getMonth()<6?1:0);return `${y}-${y+1}`;};
export const localFacilities=(rows=[])=>rows.filter(f=>f.facility_type!=='opponent');
export const publishedFacilities=rows=>localFacilities(rows).filter(f=>f.status==='published');
export function exactRef(value,rows,keys=['short_name','name']){const k=norm(value);if(!k)return '';const matches=rows.filter(r=>r.active!==false&&(r.id===value||keys.some(x=>norm(r[x])===k)));return matches.length===1?matches[0].id:'';}
export function parsePlanning(text,teams,facilities,season){return String(text||'').trim().split(/\r?\n/).filter(Boolean).map((line,i)=>{const a=line.split(line.includes('\t')?'\t':';').map(x=>x.trim());return {line:i+1,source:line,team_id:exactRef(a[0],teams),facility_id:exactRef(a[4],localFacilities(facilities),['name']),weekday:weekdays.findIndex(d=>norm(d)===norm(a[1]))+1||Number(a[1])||0,start_time:a[2]||'',end_time:a[3]||'',season,formatOK:a.length===5};}).filter(r=>!/^\s*[eé]quipe\s*[;\t]/i.test(r.source));}
const time=s=>/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(s||'')?Number(s.slice(0,2))*60+Number(s.slice(3,5)):NaN;
export const validSession=s=>!!(s.team_id&&s.facility_id&&Number.isInteger(Number(s.weekday))&&Number(s.weekday)>=1&&Number(s.weekday)<=7&&time(s.end_time)>time(s.start_time)&&/^\d{4}-\d{4}$/.test(s.season||'')&&(!s.valid_from||!s.valid_until||s.valid_from<=s.valid_until));
export function conflicts(s,rows){return rows.filter(r=>r!==s&&(!s.id||r.id!==s.id)&&String(r.weekday)===String(s.weekday)&&norm(r.season)===norm(s.season)&&(!s.valid_from||!r.valid_until||s.valid_from<=r.valid_until)&&(!r.valid_from||!s.valid_until||r.valid_from<=s.valid_until)&&time(r.start_time)<time(s.end_time)&&time(s.start_time)<time(r.end_time)&&(r.facility_id&&r.facility_id===s.facility_id||r.team_id&&r.team_id===s.team_id||(s.coach_refs||[]).some(c=>(r.coach_refs||[]).includes(c))));}
export function filterSessions(rows,{team='',facility='',day='',coach='',season=''}={}){return rows.filter(s=>(!team||s.team_id===team)&&(!facility||s.facility_id===facility)&&(!day||String(s.weekday)===String(day))&&(!coach||(s.coach_refs||s.coaches||[]).includes(coach))&&(!season||norm(s.season)===norm(season))).sort((a,b)=>a.weekday-b.weekday||time(a.start_time)-time(b.start_time));}

export const sessionTeamIds=s=>[...new Set([...(s.team_refs||[]),s.team_id].filter(Boolean))];

// The public facility name may already contain the municipality (including a dash or parentheses).
export function facilityLabel(f){const name=String(f.name||'').trim(),city=String(f.city||'').trim();const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();const n=normalize(name),c=normalize(city);return !name?city:!c||n===c||n.endsWith(' '+c)?name:name+' · '+city;}
