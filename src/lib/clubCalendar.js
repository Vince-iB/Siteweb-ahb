import {poolBase,round,overview} from './poolData.js';
const escape=s=>String(s??'').replace(/\\/g,'\\\\').replace(/\r\n?|\n/g,'\\n').replace(/[,;]/g,'\\$&');
const day=s=>s.replaceAll('-','');
const next=(s,n)=>new Date(Date.parse(s+'T12:00Z')+86400000*n).toISOString().slice(0,10);
const stamp=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'');
function fold(s){
 let line='',n=0;
 for(const ch of s){const len=new TextEncoder().encode(ch).length;if(n+len>75){line+='\r\n ';n=1;}line+=ch;n+=len;}
 return line;
}
export async function weekends(matches){
 const bases=[...new Set(matches.filter(m=>!m.match_date&&!m.round_week).map(m=>poolBase(m.source_url)).filter(Boolean))];
 return new Map(await Promise.all(bases.map(async b=>[b,await overview(b).then(x=>x.days).catch(()=>[])])));
}
export function eventLines(m,dates,origin,now){
 const range=dates.get(poolBase(m.source_url))?.find(d=>Number(d.journee_numero)===round(m));
 const start=m.match_date||(m.round_week?next(m.round_week,5):range?.date_debut);
 if(!start||!/^\d{4}-\d\d-\d\d$/.test(start))return [];
 const clock=m.match_date&&/^([01]\d|2[0-3]):[0-5]\d/.test(m.match_time||'')?m.match_time.slice(0,5):null;
 const cancelled=/annul/i.test(m.match_status||''),pending=!clock||/report/i.test(m.match_status||'');
 const finish=m.match_date?start:m.round_week?next(start,1):range?.date_fin||start;
 const time=clock?['DTSTART;TZID=Europe/Paris:'+day(start)+'T'+clock.replace(':','')+'00','DURATION:PT1H30M']:['DTSTART;VALUE=DATE:'+day(start),'DTEND;VALUE=DATE:'+day(next(finish,1))];
 const title=(cancelled?'Annulé · ':pending?'À confirmer · ':'')+m.home_name+' – '+m.away_name;
 return ['BEGIN:VEVENT','UID:'+m.id+'@avignonhandball.fr','DTSTAMP:'+stamp(now),...time,
 'SUMMARY:'+escape(title),'LOCATION:'+escape([m.venue,m.address,m.city].filter(Boolean).join(', ')),
 'URL:'+origin+'/matchs/'+encodeURIComponent(m.slug||m.id),'DESCRIPTION:'+escape([m.round_name,m.match_status,clock?'Durée indicative de 90 minutes':'Horaire à confirmer',origin+'/matchs/'+encodeURIComponent(m.slug||m.id)].filter(Boolean).join('\n')),
 'STATUS:'+(cancelled?'CANCELLED':pending?'TENTATIVE':'CONFIRMED'),'TRANSP:'+(pending||cancelled?'TRANSPARENT':'OPAQUE'),'END:VEVENT'];
}
export function calendar(title,events){
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Avignon Handball//Calendrier//FR','CALSCALE:GREGORIAN','X-WR-CALNAME:'+escape(title),
 'BEGIN:VTIMEZONE','TZID:Europe/Paris','BEGIN:DAYLIGHT','DTSTART:19960331T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','END:DAYLIGHT',
 'BEGIN:STANDARD','DTSTART:19961027T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','END:STANDARD','END:VTIMEZONE',...events,'END:VCALENDAR',''].map(fold).join('\r\n');
}
