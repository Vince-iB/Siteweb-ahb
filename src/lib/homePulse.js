// Public homepage: only data already published by the existing snapshots.
export function parisDay(now=new Date()){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}

export function shiftDay(day,offset){
 const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10);
}

export function homePulse(matches,day){
 const dow=new Date(day+'T12:00:00Z').getUTCDay();
 const saturday=shiftDay(day,(6-dow+7)%7-(dow===0?7:0));
 const sunday=shiftDay(saturday,1);
 const resultSaturday=dow===6||dow===0?saturday:shiftDay(saturday,-7);
 const resultSunday=shiftDay(resultSaturday,1);
 // Include Friday fixtures where present, preserving the Saturday/Sunday programme.
 const announcementFrom=shiftDay(saturday,-1),resultFrom=shiftDay(resultSaturday,-1);
 const scored=m=>m.home_score!=null&&m.away_score!=null&&Number.isFinite(Number(m.home_score))&&Number.isFinite(Number(m.away_score));
 const cancelled=m=>/annul|cancel|report|postpon/i.test(String(m.match_status||''));
 const seen=new Set(),valid=[];
 for(const m of matches||[]){if(!m?.id||seen.has(m.id)||!/^\d{4}-\d{2}-\d{2}$/.test(m.match_date||''))continue;seen.add(m.id);valid.push(m);}
 const chronological=(a,b)=>a.match_date.localeCompare(b.match_date)||String(a.match_time||'99:99').localeCompare(String(b.match_time||'99:99'))||String(a.id).localeCompare(String(b.id));
 const programme=valid.filter(m=>m.match_date>=announcementFrom&&m.match_date<=sunday&&!cancelled(m)).sort(chronological);
 const results=valid.filter(m=>m.match_date>=resultFrom&&m.match_date<=resultSunday&&m.match_date<=day&&scored(m)&&!cancelled(m)).sort(chronological);
 const resultFixtures=valid.filter(m=>m.match_date>=resultFrom&&m.match_date<=resultSunday&&!cancelled(m));
 const groups=[['home','À domicile'],['away','À l’extérieur'],['unknown','Lieu à confirmer']].map(([side,label])=>({side,label,matches:programme.filter(m=>(['home','away'].includes(m.team_side)?m.team_side:'unknown')===side)})).filter(g=>g.matches.length);
 return {programme,results,groups,saturday,sunday,announcementFrom,resultSaturday,resultSunday,resultFrom,resultTotal:resultFixtures.length};
}

export function homeDisplayOrder(order,studio=false){
 const legacy=['body','native-1','native-2','native-3','native-4','native-5','native-6'];
 if(studio)return order;
 // Change the legacy/default placement without rewriting CMS data or other custom sections.
 const nativeOrder=order.filter(x=>legacy.includes(x));
 const isLegacy=nativeOrder.join(',')===legacy.filter(x=>order.includes(x)).join(',');
 const next=isLegacy&&order.includes('native-3')?['native-3',...order.filter(x=>x!=='native-3')]:order;
 return next.filter(x=>x!=='body');
}

export function ownResult(m){
 if(m.home_score==null||m.away_score==null)return null;
 const h=Number(m.home_score),a=Number(m.away_score);
 if(!Number.isFinite(h)||!Number.isFinite(a))return null;
 const known=m.team_side==='home'||m.team_side==='away';
 const own=m.team_side==='away'?a:h,other=m.team_side==='away'?h:a;
 return {text:own+' – '+other,outcome:!known?'unknown':own>other?'win':own<other?'loss':'draw'};
}

export function activeStages(stages,day){
 return (stages||[]).filter(s=>s.slug&&s.starts_on&&s.ends_on&&s.ends_on>=day).sort((a,b)=>a.starts_on.localeCompare(b.starts_on)).slice(0,3);
}
