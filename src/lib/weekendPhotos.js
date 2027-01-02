// Photos du week-end : page ouverte du samedi matin au lundi midi, heure de Paris. La base applique les mêmes heures.
const DAY=86400000,at=d=>Date.parse(d+'T12:00:00Z'),iso=t=>new Date(t).toISOString().slice(0,10);
const paris=now=>Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date(now)).map(p=>[p.type,p.value]));
export function weekendOpen(now=Date.now()){const p=paris(now);return ['Sat','Sun'].includes(p.weekday)||(p.weekday==='Mon'&&Number(p.hour)<12);}
export const weekStart=d=>iso(at(d)-((new Date(at(d)).getUTCDay()+6)%7)*DAY);
export function weekendName(d){
 const s=at(weekStart(d)),a=new Date(s+5*DAY),b=new Date(s+6*DAY),month=x=>x.toLocaleDateString('fr-FR',{month:'long',timeZone:'UTC'}),n=x=>x.getUTCDate()===1?'1er':x.getUTCDate();
 return month(a)===month(b)?`${n(a)} et ${n(b)} ${month(b)}`:`${n(a)} ${month(a)} et ${n(b)} ${month(b)}`;
}
export const matchWhen=m=>[new Date(at(m.match_date)).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}),m.match_time?String(m.match_time).slice(0,5).replace(':','h'):''].filter(Boolean).join(' · ');
/** Version d'essai : le prochain week-end qui a des matchs, sans photo. */
export function trialWeekend(matches,teams,day){
 const names=new Map(teams.map(t=>[t.id,t.name])),next=matches.filter(m=>m.match_date&&weekStart(m.match_date)>=weekStart(day)&&!/annul|report|forfait/i.test(m.match_status||'')).sort((a,b)=>(a.match_date+(a.match_time||'')).localeCompare(b.match_date+(b.match_time||'')));
 const week=next[0]&&weekStart(next[0].match_date);
 return next.filter(m=>weekStart(m.match_date)===week).map(({id,match_date,match_time,home_name,away_name,home_logo,away_logo,team_id})=>({id,match_date,match_time,home_name,away_name,home_logo,away_logo,team_name:names.get(team_id)||'',images:[],waiting:false}));
}
