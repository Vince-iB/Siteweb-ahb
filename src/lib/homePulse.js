// Public homepage: only data already published by the existing snapshots.
export function parisDay(now=new Date()){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}

export function shiftDay(day,offset){
 const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10);
}

// Use the club's timezone rather than the browser or hosting region.
export function parisClock(now=new Date()){
 return new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
}
export function weekendStart(day){
 const dow=new Date(day+'T12:00:00Z').getUTCDay();
 return shiftDay(day,(6-dow+7)%7-(dow===0?7:0));
}
const scoreComplete=m=>m.home_score!=null&&m.away_score!=null&&Number.isFinite(Number(m.home_score))&&Number.isFinite(Number(m.away_score));
const cancelled=m=>/annul|cancel|report|postpon|exempt/i.test(String(m.match_status||''));
export function elapsedFixture(m,day,clock='00:00'){
 if(cancelled(m)||!m.match_date||m.match_date>day)return false;
 if(scoreComplete(m))return true;
 if(/termin[ée]|jou[ée]|valid[ée]|forfait/i.test(String(m.match_status||'')))return true;
 if(m.match_date<day)return true;
 const t=String(m.match_time||'').slice(0,5);
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(clock))return false;
 const mins=v=>Number(v.slice(0,2))*60+Number(v.slice(3,5));
 // Indicative transition only. No official result is asserted until a score is published.
 return mins(clock)>=mins(t)+60;
}
export function homePulse(matches,day,clock='00:00'){
 const current=weekendStart(day);
 const seen=new Set(),valid=[];
 for(const m of matches||[]){if(!m?.id||seen.has(m.id)||!/^\d{4}-\d{2}-\d{2}$/.test(m.match_date||'')||cancelled(m))continue;seen.add(m.id);valid.push({...m,team_side:resolveHomeSide(m)});}
 const chronological=(a,b)=>a.match_date.localeCompare(b.match_date)||String(a.match_time||'99:99').localeCompare(String(b.match_time||'99:99'))||String(a.id).localeCompare(String(b.id));
 const inWeekend=(m,sat)=>m.match_date>=shiftDay(sat,-1)&&m.match_date<=shiftDay(sat,1);
 const played=valid.filter(m=>elapsedFixture(m,day,clock));
 const latest=[...played].filter(m=>[0,5,6].includes(new Date(m.match_date+'T12:00Z').getUTCDay())).sort(chronological).at(-1)||[...played].sort(chronological).at(-1);
 const playedWeekend=d=>{const dow=new Date(d+'T12:00:00Z').getUTCDay();return dow===0?shiftDay(d,-1):dow===6?d:weekendStart(d);};
 const resultSaturday=latest?playedWeekend(latest.match_date):shiftDay(current,-7);
 const resultSunday=shiftDay(resultSaturday,1),resultFrom=shiftDay(resultSaturday,-1);
 const resultFixtures=valid.filter(m=>inWeekend(m,resultSaturday));
 // A weekday fixture belongs to the displayed week only when it is on Friday–Sunday.
 // If no weekend has data, retain the most recent actual match date rather than hide it.
 const results=played.filter(m=>inWeekend(m,resultSaturday)).sort(chronological);
 const fallback=!results.length&&latest?played.filter(m=>m.match_date===latest.match_date).sort(chronological):results;
 const future=valid.filter(m=>!elapsedFixture(m,day,clock)&&m.match_date>=day&&!scoreComplete(m));
 let saturday=current;
 if(!future.some(m=>inWeekend(m,saturday))&&future.length){const first=[...future].sort(chronological)[0];saturday=playedWeekend(first.match_date);}
 const sunday=shiftDay(saturday,1),announcementFrom=shiftDay(saturday,-1);
 const programme=future.filter(m=>inWeekend(m,saturday)||(m.match_date>=day&&m.match_date<announcementFrom)).sort(chronological);
 const groups=groupHomeFixtures(programme);
 const pulse={programme,results:fallback,groups,saturday,sunday,announcementFrom,resultSaturday,resultSunday,resultFrom,resultTotal:Math.max(fallback.length,resultFixtures.length),scoreCount:fallback.filter(scoreComplete).length};
 return {...pulse,...futureHomePreview(valid,pulse)};
}

export function homeDisplayOrder(order,studio=false){
 const legacy=['body','native-1','native-2','native-3','native-4','native-5','native-6'];
 if(studio)return order;
 // Change the legacy/default placement without rewriting CMS data or other custom sections.
 const nativeOrder=order.filter(x=>legacy.includes(x));
 const isLegacy=nativeOrder.join(',')===legacy.filter(x=>order.includes(x)).join(',');
 const first=['native-3','native-2'].filter(id=>order.includes(id));
 const next=isLegacy&&order.includes('native-3')?[...first,...order.filter(x=>!first.includes(x))]:order;
 return next.filter(x=>x!=='body');
}

// Le texte suit la règle du handball : le premier chiffre est celui de l’équipe qui reçoit.
export function ownResult(m){
 if(m.home_score==null||m.away_score==null)return null;
 const h=Number(m.home_score),a=Number(m.away_score);
 if(!Number.isFinite(h)||!Number.isFinite(a))return null;
 const side=resolveHomeSide(m),known=side!=='unknown';
 const own=side==='away'?a:h,other=side==='away'?h:a;
 return {text:h+' – '+a,own,other,outcome:!known?'unknown':own>other?'win':own<other?'loss':'draw'};
}

export function activeStages(stages,day){
 return (stages||[]).filter(s=>s.slug&&s.starts_on&&s.ends_on&&s.ends_on>=day).sort((a,b)=>a.starts_on.localeCompare(b.starts_on)).slice(0,3);
}

export function resolveHomeSide(m){
 if(m.team_side==='home'||m.team_side==='away')return m.team_side;
 const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toUpperCase().replace(/[\s-]+/g,' ');
 const exact=v=>['AVIGNON','AVIGNON HANDBALL','AVIGNON HB','OGAHB'].includes(norm(v));
 const has=v=>/\bAVIGNON\b/.test(norm(v));
 const h=exact(m.home_name),a=exact(m.away_name);
 return h&&!has(m.away_name)?'home':a&&!has(m.home_name)?'away':'unknown';
}

export function groupHomeFixtures(rows){
 return [['home','À domicile'],['away','À l’extérieur'],['unknown','Lieu à confirmer']].map(([side,label])=>({side,label,matches:rows.filter(m=>m.team_side===side)})).filter(g=>g.matches.length);
}

export function futureHomePreview(valid,pulse){
 const chronological=(a,b)=>a.match_date.localeCompare(b.match_date)||String(a.match_time||'99:99').localeCompare(String(b.match_time||'99:99'))||String(a.id).localeCompare(String(b.id));
 const weekOf=d=>shiftDay(d,-((new Date(d+'T12:00:00Z').getUTCDay()+6)%7));
 const rows=valid.filter(m=>m.match_date>pulse.sunday&&m.home_score==null&&m.away_score==null&&!/annul|cancel|report|postpon|forfait/i.test(String(m.match_status||''))).sort(chronological);
 const countDays=ms=>new Set(ms.map(m=>m.match_date)).size;
 // Estimate occupied row heights, including the visible date and side headers.
 const groupCost=gs=>gs.reduce((n,g)=>n+g.matches.length+.48*countDays(g.matches)+.38,0);
 const target=pulse.results.length+.48*countDays(pulse.results)+.45;
 const initial=groupCost(pulse.groups);
 const budget=Math.max(0,target-initial);
 const weeks=[];let used=0,shown=0;
 for(const m of rows){
   const start=weekOf(m.match_date);
   const last=weeks.at(-1),same=last?.start===start;
   const candidate=same?[...last.matches,m]:[m];
   const before=same?groupCost(last.groups):0;
   const groups=groupHomeFixtures(candidate);
   const delta=groupCost(groups)-before+(same?0:.45);
   if(used+delta>budget+.35)break;
   used+=delta;shown++;
   if(same){last.matches=candidate;last.groups=groups;}else weeks.push({start,end:shiftDay(start,6),matches:candidate,groups});
 }
 return {weeks,nextDate:rows[shown]?.match_date||null};
}
