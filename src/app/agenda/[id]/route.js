import {getSite} from '@/lib/site';
import {calendar,eventLines,weekends} from '@/lib/clubCalendar';
export async function GET(req,{params}){
 const {id}=await params;
 const site=await getSite();
 if(!site.calendarComplete)return new Response('Calendrier indisponible',{status:503});
 const url=new URL(req.url),single=url.searchParams.get('match');
 const team=site.teams.find(t=>t.id===id);
 if(!team)return new Response(null,{status:404});
 const matches=site.matches.filter(m=>m.team_id===id&&(!single||single===m.id));
 const dates=await weekends(matches),now=new Date();
 const events=matches.flatMap(m=>eventLines(m,dates,url.origin,now));
 if(!events.length)return new Response('Date à confirmer',{status:single?404:503});
 return new Response(calendar('Avignon Handball · '+team.name,events),{headers:{'Content-Type':'text/calendar; charset=utf-8','Content-Disposition':'attachment; filename="avignon-handball.ics"','Cache-Control':'public, max-age=300'}});
}
