export const addDays=(d,n)=>{const a=new Date(d+'T12:00:00Z');a.setUTCDate(a.getUTCDate()+n);return a.toISOString().slice(0,10)};
export const monday=d=>addDays(d,-((new Date(d+'T12:00:00Z').getUTCDay()+6)%7));
export const isResult=m=>m.home_score!=null&&m.away_score!=null;
export const latestResultWeek=(matches,team,today)=>{const dates=matches.filter(m=>isResult(m)&&m.match_date&&m.match_date<=today&&(!team||m.team_id===team)).map(m=>m.match_date).sort();return monday(dates.at(-1)||today)};
export function inPeriod(m,start,end,period){if(period==='all')return true;if(m.match_date)return m.match_date>=start&&m.match_date<=end;if(m.round_week)return m.round_week<=end&&addDays(m.round_week,6)>=start;return false;}
