export const addDays=(d,n)=>{const a=new Date(d+'T12:00:00Z');a.setUTCDate(a.getUTCDate()+n);return a.toISOString().slice(0,10)};
export const monday=d=>addDays(d,-((new Date(d+'T12:00:00Z').getUTCDay()+6)%7));
export const isResult=m=>m.home_score!=null&&m.away_score!=null;
export const latestResultWeek=(matches,team,today)=>{const dates=matches.filter(m=>isResult(m)&&m.match_date&&m.match_date<=today&&(!team||m.team_id===team)).map(m=>m.match_date).sort();return monday(dates.at(-1)||today)};
// Current week while a match is still to come in it, otherwise the next week that has one.
export const nextMatchWeek=(matches,team,today)=>{const now=monday(today);const weeks=matches.filter(m=>!isResult(m)&&(!team||m.team_id===team)).map(m=>m.match_date?(m.match_date>=today?monday(m.match_date):''):m.round_week?monday(m.round_week):'').filter(w=>w>=now).sort();return weeks[0]||now};
export function inPeriod(m,start,end,period){if(period==='all')return true;if(m.match_date)return m.match_date>=start&&m.match_date<=end;if(m.round_week)return m.round_week<=end&&addDays(m.round_week,6)>=start;return false;}

export function comparePendingRounds(a,b){const round=m=>{const label=String(m.round_name||'');const n=label.match(/(?:journ[ée]e|\bj)\s*[-:]?\s*(\d+)/i)?.[1]||label.match(/^\s*(\d+)\s*$/)?.[1];return n?Number(n):Number.MAX_SAFE_INTEGER;};return round(a)-round(b)||String(a.team_id||'').localeCompare(String(b.team_id||''))||String(a.id||'').localeCompare(String(b.id||''));}
export function compareCalendarMatches(a,b){const date=m=>m.match_date||m.round_week||'9999';return date(a).localeCompare(date(b))||((!a.match_date&&!a.round_week&&!b.match_date&&!b.round_week)?comparePendingRounds(a,b):String(a.match_time||'').localeCompare(String(b.match_time||'')));}
