// Grand Voyage de la Horde : chaque déplacement joué fait avancer la meute.
import {shiftDay} from './homePulse.js'
import {fixtures,proximity} from './horde.js'
import {STOPS,LEGS} from '../data/voyage.js'
import {TOWNS,CLUB_TOWNS} from '../data/voyageTowns.js'
const GIMARD=[4.8461,43.9383]
const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/^\s*\d{5}\s*/,'').replace(/\bST\b/g,'SAINT').replace(/[^A-Z0-9]+/g,' ').trim()
const byName=new Map(Object.keys(TOWNS).map(k=>[norm(k),k]))
byName.set('SANARY SUR MER','Sanary')
/** Ville et distance d'un déplacement. null si rien ne permet de la connaître : on ne devine pas. */
export function tripPlace({city,opponent,xy}){
 let town=byName.get(norm(city))
 if(!town&&!norm(city))town=CLUB_TOWNS.find(([re])=>re.test(norm(opponent)))?.[1]
 if(town)return {town,km:TOWNS[town].km,est:!!TOWNS[town].est}
 if(xy)return {town:String(city||'').replace(/^\d{5}\s*/,'')||opponent,km:Math.round(proximity(GIMARD,xy)*1.33),est:true}
 return null
}
const saturday=day=>{const dow=new Date(day+'T12:00:00Z').getUTCDay();return shiftDay(day,6-(dow||7))}
/** rows : sortie de fixtures(). Un seul trajet par équipe et par jour (plateaux), le plus long. */
export function voyageWeeks(rows,day,ahead=4){
 const trips=new Map();let unknown=0
 for(const r of rows){
  if(!r.away||r.skip||!(r.done||r.date>=day))continue
  const place=tripPlace(r);if(!place){if(r.done)unknown++;continue}
  const key=r.team+'|'+r.date,old=trips.get(key),done=r.done||!!old?.done
  const t={team:r.team,slug:r.slug,name:r.name,date:r.date,town:place.town,km:place.km*2,est:place.est}
  trips.set(key,{...(old&&old.km>=t.km?old:t),done})
 }
 const all=[...trips.values()].sort((a,b)=>a.date.localeCompare(b.date))
 const build=(list,from,future)=>{
  const weeks=[];let total=from
  for(const t of list){const sat=saturday(t.date);let w=weeks.at(-1);if(w?.sat!==sat)weeks.push(w={sat,km:0,total,trips:[],future});w.trips.push(t);w.km+=t.km;total+=t.km;w.total=total}
  for(const w of weeks)w.trips.sort((a,b)=>b.km-a.km)
  return weeks
 }
 const played=all.filter(t=>t.done),past=build(played,0,false),now=past.at(-1)?.total||0
 return {weeks:[...past,...build(all.filter(t=>!t.done),now,true).slice(0,ahead)],now:past.length-1,total:now,
  trips:played.length,estimated:played.filter(t=>t.est).length,unknown,
  teams:Object.values(played.reduce((o,t)=>{(o[t.team]??={id:t.team,slug:t.slug,name:t.name,km:0}).km+=t.km;return o},{})).sort((a,b)=>b.km-a.km)}
}
// Équipes en entente (« AVENIR 84 ») : la source laisse parfois le côté inconnu en deuxième phase.
const ours=v=>/\b(AVIGNON|AVENIR 84)\b/.test(norm(v))
const withSide=m=>m.team_side==='home'||m.team_side==='away'||!ours(m.away_name)||ours(m.home_name)?m:{...m,team_side:'away'}
export const seasonVoyage=(data,places,day)=>voyageWeeks(fixtures(data.matches.map(withSide),data.teams,places,day),day)
/** Position sur la carte pour un total de km : étape quittée, part du tronçon, point et tracé parcouru. */
export function position(km){
 const last=STOPS.length-1
 if(km>=STOPS[last].km)return {i:last,f:0,xy:STOPS[last].xy,path:[STOPS[last].xy],arrived:true}
 const i=Math.max(0,STOPS.findIndex(s=>s.km>km)-1),f=Math.max(0,(km-STOPS[i].km)/(STOPS[i+1].km-STOPS[i].km)),leg=LEGS[i]
 const size=leg.slice(1).map((p,n)=>Math.hypot(p[0]-leg[n][0],p[1]-leg[n][1]))
 let left=size.reduce((a,b)=>a+b,0)*f;const path=[leg[0]]
 for(let n=0;n<size.length;n++){
  if(left>=size[n]){path.push(leg[n+1]);left-=size[n];continue}
  const q=left/size[n];path.push([leg[n][0]+(leg[n+1][0]-leg[n][0])*q,leg[n][1]+(leg[n+1][1]-leg[n][1])*q]);break
 }
 return {i,f,xy:path[path.length-1],path,arrived:false}
}
/** Phrase d'étape : ville atteinte cette semaine-là et distance de la suivante. */
export function stage(total,before){
 const {i,arrived}=position(total),reached=STOPS.filter(s=>s.km>before&&s.km<=total).at(-1)
 return {here:STOPS[i],reached,next:arrived?null:STOPS[i+1],left:arrived?0:STOPS[i+1].km-total}
}
