import test from 'node:test'
import assert from 'node:assert/strict'
import {branches,choices,deposit,frames,frameWhen,photoCount,placement,shortTitle,timeline} from '../src/lib/taniere.js'
import {pageContent} from '../src/lib/taniereHistoire.js'
const id='11111111-2222-3333-4444-555555555555',photo=(i,o={})=>({id:'p'+i,event:id,year:2016,precision:'year',date:null,title:'Fête',...o})
const event={id,year:2016,title:'Fête',cover:'p2',x:20,y:80}
const list=frames([photo(1),photo(2),photo(3,{event:null,title:'Tournoi'})],[event])
const rows=timeline([{year:'2016',text:'Champion de France Nationale 3 — accession en Nationale 2.'},{year:'2010',text:'Montée.'}],list)
test('plusieurs photos dans un encadré, vignette et cadrage choisis, une feuille par souvenir',()=>{
 assert.deepEqual(list.map(f=>[f.title,f.photos.length,f.cover.id,f.focus]),[['Fête',2,'p2','20% 80%'],['Tournoi',1,'p3','50% 50%']])
 assert.equal(photoCount(rows[1]),3)
 // Vignette retirée depuis : la première photo la remplace.
 assert.equal(frames([photo(1)],[event])[0].cover.id,'p1')
 assert.deepEqual(frames([photo(1),photo(2)]).length,2)
})
test('l’année propose ses encadrés, puis les repères du club sans photo',()=>{
 assert.deepEqual(choices(2016,rows).frames.map(f=>f.title),['Fête']);assert.deepEqual(choices(2016,rows).ideas,['Champion de France Nationale 3'])
 assert.deepEqual(choices(2010,rows),{frames:[],ideas:['Montée']});assert.deepEqual(choices(1980,rows),{frames:[],ideas:[]})
 assert.deepEqual(choices(2016,timeline([{year:'2016',text:'FÊTE du titre — suite'}],list)).ideas,[])
 assert.ok(shortTitle('mot '.repeat(40)).length<=60);assert.equal(shortTitle('Après trois saisons en Nationale 2, les filles repartent en Nationale 3.'),'Après trois saisons en Nationale 2, les filles repartent…');assert.match(placement(2016,rows,2026,list[0]),/Fête.*2 photos/)
})
test('dépôt : encadré transmis seulement s’il est choisi',()=>{
 const ok={precision:'year',year:'2016',title:'A',consent:true}
 assert.equal(deposit({...ok,event:id},2026).p_event,id);assert.equal('p_event' in deposit(ok,2026),false);assert.throws(()=>deposit({...ok,event:'x'},2026))
 assert.equal(frameWhen({year:2016,photos:[photo(1),photo(2,{precision:'day',date:'2016-05-21'})]}),'2016');assert.equal(frameWhen({year:2016,photos:[photo(1),photo(2)]}),'2016')
})
test('même événement : encadrés rattachés en sous-branches, un seul niveau',()=>{
 const f=id=>({id}),story={key:'paris'},show=(l,s,g)=>branches(l,s,g).map(b=>[b.key,b.children.map(c=>c.id)])
 assert.deepEqual(show([f('a'),f('b'),f('c')],[story],{b:'recit:paris',c:'recit:paris'}),[['encadre:a',[]],['recit:paris',['b','c']]])
 assert.deepEqual(show([f('a'),f('b')],[],{b:'encadre:a'}),[['encadre:a',['b']]])
 // Parent retiré, encadré rattaché à lui-même ou en chaîne : aucune photo ne disparaît.
 for(const g of [{b:'recit:paris'},{b:'encadre:b'},{a:'encadre:b',b:'encadre:a'}])assert.deepEqual(show([f('a'),f('b')],[],g),[['encadre:a',[]],['encadre:b',[]]])
 assert.deepEqual(show([f('a'),f('b'),f('c')],[],{b:'encadre:a',c:'encadre:b'}),[['encadre:a',['b']],['encadre:c',[]]])
 assert.deepEqual(pageContent({groupes:{a:'recit:paris',b:'x',c:3}}).groupes,{a:'recit:paris'});assert.deepEqual(pageContent(null).groupes,{})
 assert.deepEqual(pageContent({recits:[{key:'a',title:'T',card:' Finale '},{key:'b',title:'T'}]}).recits.map(r=>r.card),['Finale',''])
})
