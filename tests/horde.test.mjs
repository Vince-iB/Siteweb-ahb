import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {fixtures,weekend,trips,bilan,proximity} from '../src/lib/horde.js'
const m={id:'a',match_date:'2026-12-18',team_id:'1',team_side:'away',home_score:9,away_score:12,city:'84000 Avignon'}
const g={a:{destination:{latitude:44,longitude:5},origin:{latitude:43,longitude:4},km:18.4,line:[[4,43],[5,44]]}}
const rows=fixtures([m,m,{...m,id:'b',match_date:'2026-12-20',team_side:'home',home_score:12},{...m,id:'c',match_status:'Reporté'},{...m,id:'d',match_date:'2026-12-21'},{...m,id:'x',team_side:'unknown'}],[],g,'2026-12-20')
test('Friday through Sunday with club perspective, no duplicates or postponed fixtures',()=>{
 const w=weekend(rows,'2026-12-19'),s=bilan(w)
 assert.equal(w.length,3);assert.equal(s.n,2);assert.equal(s.win,1);assert.equal(s.draw,1)
 assert.equal(s.scored,24);assert.equal(s.against,21)
})
test('Round trips only, no guessed missing distances',()=>{
 const a=trips(rows);assert.equal(a.n,2);assert.equal(a.known,1);assert.equal(a.km,36.8)
 assert.equal(rows.find(r=>r.id==='d').done,false)
 assert.equal(trips([]).avg,null)
})
test('Distances from device',()=>{assert.equal(proximity([4,44],[4,44]),0);assert.ok(proximity([4,44],[4,45])>110)})

test('Le bilan et les cartes restent publics, sans outil de publication Instagram',()=>{
 const source=readFileSync(new URL('../src/components/site/Horde.jsx',import.meta.url),'utf8')
 for(const label of ['Bilan du week-end','Carte du week-end','Carte de la saison']) assert.ok(source.includes(label))
 assert.doesNotMatch(source,/Instagram|hordePoster/)
 assert.equal(existsSync(new URL('../src/components/site/hordePoster.js',import.meta.url)),false)
})

test('L’agenda conserve ses commandes et réserve le message de recette à Preview',()=>{
 const calendar=readFileSync(new URL('../src/components/site/TeamCalendar.jsx',import.meta.url),'utf8')
 const team=readFileSync(new URL('../src/app/equipes/[id]/page.tsx',import.meta.url),'utf8')
 for(const label of ['M’abonner','Copier le lien','Télécharger une fois (.ics)']) assert.ok(calendar.includes(label))
 assert.match(calendar,/\{isPreview&&<p>Version de test/)
 assert.doesNotMatch(calendar,/hostname\.endsWith/)
 assert.match(team,/isPreview=\{process\.env\.VERCEL_ENV==='preview'\}/)
})
