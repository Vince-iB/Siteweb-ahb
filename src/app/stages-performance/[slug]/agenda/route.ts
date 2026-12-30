import {getStageContent} from '@/lib/stageContent';
import {datesPending} from '@/lib/stageModel';
const escape=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,'\\$&');
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const s=(await getStageContent()).stages.find(x=>x.slug===slug);
 if(!s||s.show_in_agenda===false||datesPending(s))return new Response('Stage indisponible',{status:404});
 const end=new Date(s.ends_on+'T12:00:00Z');end.setUTCDate(end.getUTCDate()+1);
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Avignon Handball//AH Stages//FR','BEGIN:VEVENT','UID:stage-'+s.id+'@avignon-handball','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),'DTSTART;VALUE=DATE:'+s.starts_on.replaceAll('-',''),'DTEND;VALUE=DATE:'+end.toISOString().slice(0,10).replaceAll('-',''),'SUMMARY:'+escape(s.title),'LOCATION:'+escape(s.facility||'Avignon'),'DESCRIPTION:'+escape(s.hours||'Consultez la fiche du stage pour les horaires.'),'END:VEVENT','END:VCALENDAR',''];
 return new Response(lines.join('\r\n'),{headers:{'Content-Type':'text/calendar; charset=utf-8','Content-Disposition':'attachment; filename="stage.ics"','Cache-Control':'no-store'}})
}
