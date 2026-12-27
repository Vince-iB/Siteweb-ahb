import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {seasonVoyage,tripPlace,voyageWeeks,position,stage} from '../src/lib/voyage.js'
import {STOPS,LEGS} from '../src/data/voyage.js'
import {TOWNS,CLUB_TOWNS} from '../src/data/voyageTowns.js'
const row=o=>({away:true,done:true,skip:false,team:'a',name:'A',date:'2026-12-12',city:'83260 LA CRAU',opponent:'LA CRAU',...o})
test('le lieu réel du match passe avant la ville du club, et rien n’est deviné',()=>{
 assert.equal(tripPlace({city:'13380 PLAN DE CUQUES',opponent:'SUD ACTION MARSEILLE'}).town,'Plan-de-Cuques')
 assert.equal(tripPlace({city:'83700 ST RAPHAEL',opponent:'X'}).town,'Saint-Raphaël')
 assert.equal(tripPlace({city:'',opponent:'USAM NIMES GARD'}).town,'Nîmes')
 assert.equal(tripPlace({city:'',opponent:'CLUB INCONNU'}),null)
 const far=tripPlace({city:'31000 Toulouse',opponent:'X',xy:[1.44,43.6]});assert.ok(far.est&&far.km>300&&far.km<420)
 for(const [,t] of CLUB_TOWNS)assert.ok(TOWNS[t],t)
})
test('aller-retour, un trajet par équipe et par jour, sans domicile ni forfait',()=>{
 const v=voyageWeeks([row(),row({city:'84200 CARPENTRAS'}),row({team:'b',date:'2026-12-13'}),row({team:'c',away:false}),row({team:'d',skip:true}),row({team:'e',city:'',opponent:'CLUB INCONNU'}),row({team:'f',done:false,date:'2026-12-05'}),row({team:'g',done:false,date:'2027-01-09'})],'2026-12-27')
 assert.equal(v.total,732);assert.equal(v.trips,2);assert.equal(v.unknown,1)
 assert.deepEqual(v.weeks.map(w=>[w.sat,w.total,w.future]),[['2026-12-12',732,false],['2027-01-09',1098,true]])
 assert.equal(v.now,0);assert.equal(v.teams.length,2)
})
test('lundi rattaché à sa semaine, saison vide sans erreur',()=>{
 assert.equal(voyageWeeks([row({date:'2026-11-16'})],'2026-12-27').weeks[0].sat,'2026-11-21')
 const v=voyageWeeks([],'2026-09-01');assert.equal(v.now,-1);assert.equal(v.total,0)
 // Avant le premier match, le curseur reste à Avignon et non sur un match à venir.
 assert.equal(voyageWeeks([row({done:false,date:'2026-09-06'})],'2026-09-01').now,-1)
})
test('la meute avance le long du tracé, jusqu’à Sydney',()=>{
 assert.equal(LEGS.length,STOPS.length-1);assert.deepEqual(position(0).xy,LEGS[0][0])
 let last=-1;for(let k=0;k<=23000;k+=250){const p=position(k);assert.ok(p.i+p.f>=last);last=p.i+p.f;assert.ok(p.xy.every(Number.isFinite))}
 for(const [i,s] of STOPS.entries())assert.equal(position(s.km).i,i)
 assert.equal(stage(12600,12000).reached.name,'Pékin');assert.equal(stage(12700,12600).reached,undefined);assert.equal(stage(30000,29000).next,null)
})
test('page reliée, sans total affiché si une source manque',()=>{
 const page=fs.readFileSync('src/app/la-horde/grand-voyage/page.tsx','utf8')
 assert.match(page,/calendarComplete&&places/);assert.match(fs.readFileSync('src/app/la-horde/page.tsx','utf8'),/VoyageBanner/)
 assert.match(fs.readFileSync('src/app/sitemap.ts','utf8'),/grand-voyage/);assert.ok(fs.existsSync('public/voyage/monde.svg'))
})
test('entente au côté inconnu comptée à l’extérieur seulement',()=>{
 const m=(id,home_name,away_name)=>({id,home_name,away_name,team_id:id,team_side:'unknown',match_date:'2027-01-23',home_score:20,away_score:21})
 const v=seasonVoyage({teams:[],matches:[m('a','NARBONNE','AVENIR 84'),m('b','AVENIR 84','MONTPELLIER HB (U17)'),m('c','AVIGNON 1','AVIGNON 2'),m('d','ALC LONGVIC','AVIGNON - AVENIR 84 (U18)')]},{},'2027-02-01')
 assert.deepEqual(v.weeks[0].trips.map(t=>t.town),['Longvic','Narbonne'])
})
