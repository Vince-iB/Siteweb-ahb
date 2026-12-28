import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {draw,mergeReperes,paws,reply,together,wallEntry} from '../src/lib/taniereHistoire.js'
test('la Régie l’emporte sur les repères du code, un doute se voit',()=>{
 const m=mergeReperes([{year:'2016',text:'Régie'}],[{year:'2016',text:'Code'},{year:'2018',text:'Titre.',check:true}])
 assert.deepEqual(m,[{year:'2016',text:'Régie'},{year:'2018',text:'Titre. (à confirmer)'}])
})
test('une empreinte par année, de la fondation à aujourd’hui',()=>{
 const p=paws([{year:1968,frames:[]},{year:2025,frames:[{photos:[1,2]}]}],2026)
 assert.equal(p.length,59);assert.deepEqual([p[0].state,p[1].state,p[57].state,p[57].photos],['known','empty','photo',2])
})
test('mur des anciens : années remises dans l’ordre, contrôlées, croisées',()=>{
 const me=wallEntry({name:' Léa ',role:'inconnu',from:'2003',to:'1996'},2026)
 assert.deepEqual(me,{name:'Léa',role:'Joueuse ou joueur',from:1996,to:2003})
 assert.deepEqual(together(me,[{from:1990,to:1996},{from:2004,to:2010}]).length,1)
 for(const bad of [{name:''},{name:'x'.repeat(41)},{from:'1900'},{to:'2030'},{to:''}])assert.throws(()=>wallEntry({name:'A',from:'2000',to:'2001',...bad},2026))
})
test('réponse à une énigme : sujet connu, texte borné',()=>{
 assert.equal(reply({topic:'q-coupe',body:' Un quart '}).body,'Un quart')
 for(const bad of [{topic:'<b>'},{body:' '},{body:'x'.repeat(1001)},{author:'x'.repeat(41)}])assert.throws(()=>reply({topic:'le-h',body:'a',...bad}))
})
test('jeu : la bonne année est toujours proposée',()=>{
 const src=fs.readFileSync('src/data/taniere.ts','utf8'),q=[...src.matchAll(/year:(\d{4}),options:\[([\d,]+)\]/g)]
 assert.ok(q.length>=5);for(const [,y,o] of q)assert.ok(o.split(',').includes(y))
 assert.equal(new Set(draw([1,2,3,4,5,6],5)).size,5)
})
test('menus : Tanière, Horde et Contact présents, arbre et vignettes gardés',()=>{
 const h=fs.readFileSync('src/components/layout/Header.tsx','utf8'),f=fs.readFileSync('src/components/layout/Footer.tsx','utf8')
 for(const x of ['/taniere#histoires','/la-horde/grand-voyage','/contact'])assert.ok(h.includes('|'+x))
 assert.match(f,/href="\/taniere"/);assert.match(fs.readFileSync('src/components/site/Taniere.tsx','utf8'),/className="ah-tree"/)
})
