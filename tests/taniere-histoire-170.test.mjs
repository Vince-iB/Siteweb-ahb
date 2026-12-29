import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {timeline} from '../src/lib/taniere.js'
import {allDates,draw,initials,majorDates,mandate,pageContent,paws,profile,reply,together,wallEntry} from '../src/lib/taniereHistoire.js'
test('dates : tout dans La Tanière, les grandes dates sûres dans Projet club',()=>{
 const {dates}=pageContent({dates:[{year:'1968',text:'A',major:false},{year:'2016',text:'B',major:true},{year:'2018',text:'C.',major:true,check:true},{year:'',text:'X'}]})
 assert.deepEqual(allDates(dates).map(d=>d.text),['A','B','C. (à confirmer)']);assert.deepEqual(majorDates(dates),[{year:'2016',text:'B'}])
})
test('contenus incomplets ou dangereux ignorés, base vide sans erreur',()=>{
 const c=pageContent({recits:[{key:'a',title:'T',body:'un\n\ndeux'},{title:'sans clé'}],videos:[{year:2016,title:'V',href:'javascript:alert(1)'},{year:2016,title:'V',href:'https://a.fr'}],questions:[{text:'Q',year:2016,wrong:[2020,2010]},{text:'Q',year:2016}]})
 assert.deepEqual(c.recits[0].body,['un','deux']);assert.equal(c.recits.length,1);assert.equal(c.videos.length,1);assert.deepEqual(c.questions.map(q=>q.options),[[2010,2016,2020]])
 assert.deepEqual(pageContent(null).dates,[])
})
test('une empreinte par année, de la fondation à aujourd’hui',()=>{
 const p=paws([{year:1968,frames:[]},{year:2025,frames:[{photos:[1,2]}]}],2026)
 assert.equal(p.length,59);assert.deepEqual([p[0].state,p[1].state,p[57].state,p[57].photos],['known','empty','photo',2])
})
test('mur des anciens : années remises dans l’ordre, contrôlées, croisées',()=>{
 const me=wallEntry({name:' Léa ',role:'inconnu',from:'2003',to:'1996'},2026)
 assert.deepEqual(me,{name:'Léa',role:'Joueuse ou joueur',from:1996,to:2003,contacts:[]})
 assert.deepEqual(together(me,[{from:1990,to:1996},{from:2004,to:2010}]).length,1)
 for(const bad of [{name:''},{name:'x'.repeat(41)},{from:'1900'},{to:'2030'}])assert.throws(()=>wallEntry({name:'A',from:'2000',to:'2001',...bad},2026))
})
test('mur : une seule année suffit, profil reconstruit et affiché seulement avec accord',()=>{
 assert.equal(wallEntry({name:'A',from:'2001',to:''},2026).to,2001)
 for(const [n,v,out] of [['Instagram','@lea.84','https://www.instagram.com/lea.84'],['Instagram','https://instagram.com/lea.84/?igsh=x','https://www.instagram.com/lea.84'],['Instagram','lea.com','https://www.instagram.com/lea.com'],['Facebook','m.facebook.com/lea.martin','https://www.facebook.com/lea.martin'],['Facebook','https://www.facebook.com/profile.php?id=100012345&x=1','https://www.facebook.com/profile.php?id=100012345'],['LinkedIn','https://fr.linkedin.com/in/lea-m-84/','https://www.linkedin.com/in/lea-m-84'],['','x','']])assert.equal(profile(n,v),out)
 for(const [n,v] of [['Instagram','https://evil.fr/lea'],['Instagram','https://evilinstagram.com/lea'],['Facebook','0612345678901234567890<'],['LinkedIn','lea'],['LinkedIn','linkedin.com/company/x'],['Facebook','javascript:alert(1)']])assert.throws(()=>profile(n,v))
 assert.throws(()=>wallEntry({name:'A',from:'2001',profiles:{Instagram:'lea'}},2026),/Acceptez/)
 assert.throws(()=>wallEntry({name:'A',from:'2001',profiles:{Facebook:' '},agree:true},2026),/Facebook, ou décochez/)
 assert.deepEqual(wallEntry({name:'A',from:'2001',profiles:{LinkedIn:'linkedin.com/in/lea',Instagram:'lea'},agree:true},2026).contacts,['https://www.instagram.com/lea','https://www.linkedin.com/in/lea'])
})
test('réponse à une énigme : sujet connu, texte borné',()=>{
 assert.equal(reply({topic:'q-coupe',body:' Un quart '}).body,'Un quart')
 for(const bad of [{topic:'<b>'},{body:' '},{body:'x'.repeat(1001)},{author:'x'.repeat(41)}])assert.throws(()=>reply({topic:'le-h',body:'a',...bad}))
})
test('jeu tiré au sort ; aucun contenu écrit dans le code',()=>{
 assert.equal(new Set(draw([1,2,3,4,5,6],5)).size,5);assert.equal(fs.existsSync('src/data/taniere.ts'),false)
})
test('menus : Tanière, Horde et Contact présents, arbre et vignettes gardés',()=>{
 const h=fs.readFileSync('src/lib/siteMenu.js','utf8'),f=fs.readFileSync('src/components/layout/Footer.tsx','utf8')
 for(const x of ['/taniere#histoires','/la-horde/grand-voyage','/contact'])assert.ok(h.includes('|'+x))
 assert.match(f,/footerMenu\(/);assert.match(h,/n.href===\x27\/taniere\x27/);assert.match(fs.readFileSync('src/components/site/Taniere.tsx','utf8'),/className="ah-tree"/)
})
test('présidents : réglés dans la Régie, rangés par début, photo sûre, année ajoutée à l’arbre',()=>{
 const {presidents:p}=pageContent({presidents:[{name:'Paul Martin',from:2012,photo:'javascript:x'},{name:'Léa Du Roux',from:'1990',to:2004,photo:'https://a.fr/p.webp'},{name:'Sans date'}]})
 assert.deepEqual(p.map(x=>[x.name,x.photo,mandate(x),initials(x.name)]),[['Léa Du Roux','https://a.fr/p.webp','1990-2004','LR'],['Paul Martin','','dès 2012','PM']])
 assert.deepEqual(timeline([{year:'1993',text:'A'}],[],p.map(x=>x.from)).map(r=>[r.year,r.milestones.length]),[[1990,0],[1993,1],[2012,0]])
 assert.deepEqual(pageContent({}).presidents,[])
})
