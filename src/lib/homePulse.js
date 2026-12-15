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
 for(const m of matches||[]){if(!m?.id||seen.has(m.id)||!/^\d{4}-\d{2}-\d{2}$/.test(m.match_date||''))continue;seen.add(m.id);valid.push({...m,team_side:resolveHomeSide(m)});}
 const chronological=(a,b)=>a.match_date.localeCompare(b.match_date)||String(a.match_time||'99:99').localeCompare(String(b.match_time||'99:99'))||String(a.id).localeCompare(String(b.id));
 const programme=valid.filter(m=>m.match_date>=announcementFrom&&m.match_date<=sunday&&!cancelled(m)).sort(chronological);
 const results=valid.filter(m=>m.match_date>=resultFrom&&m.match_date<=resultSunday&&m.match_date<=day&&scored(m)&&!cancelled(m)).sort(chronological);
 const resultFixtures=valid.filter(m=>m.match_date>=resultFrom&&m.match_date<=resultSunday&&!cancelled(m));
 const groups=groupHomeFixtures(programme);
 const pulse={programme,results,groups,saturday,sunday,announcementFrom,resultSaturday,resultSunday,resultFrom,resultTotal:resultFixtures.length};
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

export function ownResult(m){
 if(m.home_score==null||m.away_score==null)return null;
 const h=Number(m.home_score),a=Number(m.away_score);
 if(!Number.isFinite(h)||!Number.isFinite(a))return null;
 const side=resolveHomeSide(m),known=side!=='unknown';
 const own=side==='away'?a:h,other=side==='away'?h:a;
 return {text:own+' – '+other,outcome:!known?'unknown':own>other?'win':own<other?'loss':'draw'};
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
