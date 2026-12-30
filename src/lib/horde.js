import {shiftDay,resolveHomeSide,ownResult,weekendStart} from './homePulse.js'
import {point} from './travelModel.js'
export function fixtures(matches,teams,geo,day){
 const seen=new Set(),out=[]
 for(const m of matches){
  if(!m.id||seen.has(m.id)||!m.match_date||/report|annul|exempt|cancel|postpon/i.test(m.match_status||''))continue
  seen.add(m.id)
  const team=teams.find(t=>t.id===m.team_id),side=resolveHomeSide(m),away=side==='away'
  const result=m.match_date<=day?ownResult(m):null
  const g=geo[m.id]||{},dest=g.destination||m,xy=point(dest),origin=away?point(g.origin):null
  const city=m.city||dest.city||'',venue=m.venue||dest.name||''
  const dep=city.match(/\b(\d{2})\d{3}\b/)||String(m.address||'').match(/\b(\d{2})\d{3}\b/)
  out.push({id:m.id,link:m.slug||m.id,team:m.team_id,slug:team?.slug||m.team_id,name:team?.name||'Avignon',category:team?.category||team?.name||'Autres',
   side,away,date:m.match_date,time:m.match_time?.slice(0,5),opponent:away?m.home_name:side==='home'?m.away_name:m.home_name+' / '+m.away_name,
   crest:away?m.home_logo:m.away_logo,club:away?m.away_logo:m.home_logo,
   venue,city,dep:dep?.[1],address:m.address||dest.address,xy,origin,line:origin&&xy&&g.line?.length?[origin,...g.line,xy]:[],
   km:origin&&xy&&g.km!=null&&Number.isFinite(+g.km)&&+g.km>=0?2*Number(g.km):null,
   score:result?.text,own:result?.own,other:result?.other,outcome:result?.outcome,done:!!result&&side!=='unknown',future:m.match_date>day,
   skip:/forfait|suspend|arrêt/i.test(m.match_status||'')})
 }
 return out.sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))
}
export function weekend(rows,sat){
 const first=shiftDay(sat,-1),last=shiftDay(sat,1)
 return rows.filter(r=>r.date>=first&&r.date<=last)
}
export const unique=arr=>[...new Set(arr.filter(Boolean))]
export function trips(rows){
 const away=rows.filter(r=>r.away&&!r.skip),known=away.filter(r=>r.km!=null)
 const km=known.reduce((n,r)=>n+r.km,0)
 const cities=unique(away.map(r=>(r.city||'').replace(/^\d{5}\s*/,'').trim().toUpperCase()))
 return {n:away.length,known:known.length,km,avg:known.length?km/known.length:null,
  max:known.slice().sort((a,b)=>b.km-a.km)[0],cities:cities.length,deps:unique(away.map(r=>r.dep)).length}
}
export function bilan(rows,all=rows){
 const played=rows.filter(r=>r.done),wins=played.filter(r=>r.outcome==='win')
 const total={win:wins.length,draw:0,loss:0,scored:0,against:0,n:played.length}
 const streaks=new Map()
 for(const r of all.filter(r=>r.done)){
  const n=r.outcome==='win'?(streaks.get(r.team)||0)+1:0
  streaks.set(r.team,n)
  if(played.includes(r)&&n>1&&n>(total.streak?.n||0))total.streak={name:r.name,n}
 }
 for(const r of played){
  if(r.outcome!=='win')total[r.outcome]++
  const a=r.own,b=r.other
  total.scored+=a;total.against+=b
  if(r.skip)continue
  if(a>b&&a-b>(total.best?.val||0))total.best={...r,val:a-b}
  if(!total.attack||a>total.attack.val)total.attack={...r,val:a}
  if(!total.defence||b<total.defence.val)total.defence={...r,val:b}
 }
 return total
}
export function proximity(a,b){
 const rad=Math.PI/180
 return 12742*Math.asin(Math.min(1,Math.sqrt(Math.sin((a[1]-b[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin((a[0]-b[0])*rad/2)**2)))
}

export function hordeWeekends(rows){
 return unique(rows.filter(r=>!r.skip&&r.date&&[0,5,6].includes(new Date(r.date+'T12:00Z').getUTCDay())).map(r=>weekendStart(r.date))).sort();
}
export function hordeInitialWeekend(rows,day,clock='00:00'){
 const current=weekendStart(day),active=hordeWeekends(rows);
 const allowed=day>current||(day===current&&clock>='12:00')||weekend(rows,current).some(r=>r.done);
 if(allowed&&active.includes(current))return current;
 return active.filter(s=>s<current).at(-1)||active[0]||current;
}
