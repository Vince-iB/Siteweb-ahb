// Public homepage: only data already published by the existing snapshots.
export function parisDay(now=new Date()){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}

export function shiftDay(day,offset){
 const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10);
}

export function homePulse(matches,day){
 const dow=new Date(day+'T12:00:00Z').getUTCDay();
 const recentFrom=shiftDay(day,-7),upcomingTo=shiftDay(day,7);
 const cancelled=m=>/annul|cancel|report|postpon|forfait/i.test(String(m.match_status||''));
 const scored=m=>m.home_score!=null&&m.away_score!=null&&Number.isFinite(Number(m.home_score))&&Number.isFinite(Number(m.away_score));
 const seen=new Set(),valid=[];
 for(const m of matches||[]){if(!m?.id||seen.has(m.id)||! /^\d{4}-\d{2}-\d{2}$/.test(m.match_date||''))continue;seen.add(m.id);valid.push(m);}
 const results=valid.filter(m=>scored(m)&&m.match_date>=recentFrom&&m.match_date<=day).sort((a,b)=>b.match_date.localeCompare(a.match_date)||String(b.match_time||'').localeCompare(String(a.match_time||'')));
 const upcoming=valid.filter(m=>!scored(m)&&m.home_score==null&&m.away_score==null&&!cancelled(m)&&m.match_date>=day&&m.match_date<=upcomingTo).sort((a,b)=>a.match_date.localeCompare(b.match_date)||String(a.match_time||'99:99').localeCompare(String(b.match_time||'99:99')));
 const awaiting=valid.filter(m=>!scored(m)&&!cancelled(m)&&m.match_date<day&&m.match_date>=recentFrom).length;
 return {results,upcoming,awaiting,recentFrom,upcomingTo,focus:results.length&&(dow===0||dow===1||dow===2)?'results':upcoming.length?'upcoming':results.length?'results':'upcoming'};
}

export function activeStages(stages,day){
 return (stages||[]).filter(s=>s.slug&&s.starts_on&&s.ends_on&&s.ends_on>=day).sort((a,b)=>a.starts_on.localeCompare(b.starts_on)).slice(0,3);
}
