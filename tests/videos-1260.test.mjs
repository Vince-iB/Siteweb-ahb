import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {cleanCode,cleanLink,filterEvents,isUuid,mediaHref,mediaLabel,videoIndex} from '../src/lib/mediatheque.js';
import {siteMenu} from '../src/lib/siteMenu.js';
const read=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
test('icône : ce qu’il y a pour le match, rien si la lecture échoue',()=>{
 assert.equal(mediaLabel({videos:2,photos:1}),'Vidéo et photos');assert.equal(mediaLabel({videos:1,photos:0}),'Vidéo');assert.equal(mediaLabel({photos:1}),'Photos');assert.equal(mediaLabel({}),'');
 for(const v of [null,undefined,'x',{matches:3,home:null}])assert.deepEqual(videoIndex(v),{matches:{},home:{}});assert.equal(mediaHref('a b'),'/mediatheque?match=a%20b');
});
test('code et lien nettoyés',()=>{
 assert.equal(cleanCode(' loup\n2026 '),'loup2026');assert.equal(cleanCode({}),'');assert.equal(cleanCode('x'.repeat(200)).length,80);assert.ok(!isUuid("x' or 1=1"));
 assert.equal(cleanLink('Regarde : https://youtu.be/abc?si=1 super'),'https://youtu.be/abc?si=1');assert.equal(cleanLink(' youtu.be/abc '),'https://youtu.be/abc');assert.equal(cleanLink('www.youtube.com/watch?v=1'),'https://www.youtube.com/watch?v=1');
 for(const v of ['javascript:alert(1)','bonjour','https://a@b.fr/','http://localhost',null])assert.equal(cleanLink(v),'',String(v));
});
test('filtres de la médiathèque : recherche sans accent, date, catégorie, ordre',()=>{
 const e=(title,date,category,items=[])=>({title,date,category,items}),all=[e('Chambéry','2026-10-03','A'),e('Nîmes','2026-11-08','B',[{title:'1re mi-temps',type:'YouTube'}])];
 const names=f=>filterEvents(all,f).map(x=>x.title);
 assert.deepEqual(names({}),['Nîmes','Chambéry']);assert.deepEqual(names({sort:'asc'}),['Chambéry','Nîmes']);assert.deepEqual(names({text:'chambery'}),['Chambéry']);assert.deepEqual(names({text:'youtube'}),['Nîmes']);assert.deepEqual(names({category:'A'}),['Chambéry']);assert.deepEqual(names({date:'2026-11-08'}),['Nîmes']);
});
test('menu, page non référencée, adresse jamais envoyée avec la liste',()=>{
 assert.ok(siteMenu().find(i=>i.title==='Actualités').links.some(n=>n.href==='/mediatheque'));assert.match(read('app/mediatheque/page.tsx'),/index:false/);
 assert.ok(!/url/.test(read('lib/mediathequeAccess.ts').match(/export type MediaItem=.*/)[0]));assert.match(read('app/api/mediatheque/route.ts'),/httpOnly:true/);assert.ok(!read('app/sitemap.ts').includes('/mediatheque'));
});
