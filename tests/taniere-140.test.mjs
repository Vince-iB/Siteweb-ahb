import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {timeline,placement,deposit,when,frames} from '../src/lib/taniere.js'
const rows=timeline([{year:'1971',text:'A'},{year:'1993',text:'B'},{year:'sans date',text:'X'}],frames([{id:'1',year:1993},{id:'2',year:1993},{id:'3',year:1995},{id:'4',year:2026}]))
test('une branche par année, année absente insérée à sa place, trous signalés',()=>{
 assert.deepEqual(rows.map(r=>[r.year,r.frames.length]),[[1971,0],[1993,2],[1995,1],[2026,1]])
 assert.deepEqual(rows.map(r=>r.gap),[null,{from:1971,to:1993},null,{from:1995,to:2026}])
})
test('la place annoncée correspond à la frise',()=>{
 assert.match(placement(1993,rows,2026),/nouvelle feuille/);assert.match(placement(1971,rows,2026),/ouvrirez sa branche/)
 assert.match(placement(1985,rows,2026),/entre 1971 et 1993/);assert.match(placement(1960,rows,2026),/avant 1971/);assert.equal(placement(2030,rows,2026),'')
})
test('dépôt contrôlé : date, titre, accord',()=>{
 const ok={precision:'day',date:'2016-05-21',year:'1999',title:' Montée ',consent:'yes'}
 assert.deepEqual([deposit(ok,2026).p_year,deposit(ok,2026).p_title],[2016,'Montée'])
 assert.equal(deposit({precision:'about',date:'2016-05-21',year:'1995',title:'A',consent:true},2026).p_date,null)
 for(const bad of [{date:'2016-13-45'},{date:''},{title:' '},{consent:''},{title:'x'.repeat(61)},{precision:'year',year:'1900'}])assert.throws(()=>deposit({...ok,...bad},2026))
 assert.equal(when({precision:'about',year:1995}),'vers 1995')
})
test('rien de public sans validation, page reliée',()=>{
 const api=fs.readFileSync('src/app/api/taniere/route.ts','utf8');assert.match(api,/sendDeposit\('taniere'/);assert.doesNotMatch(api,/storage\/v1/);assert.doesNotMatch(api,/SERVICE_ROLE/)
 assert.match(fs.readFileSync('src/app/projet-club/page.tsx','utf8'),/href="\/taniere"/)
})
