import test from 'node:test';import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
registerHooks({resolve(s,c,next){return s==='./sitePresentation'?next('./sitePresentation.ts',c):next(s,c);}});
const {albumFamilies,dailyPhotos,photoSet,teamAlbums,teamPhotos}=await import('../src/lib/teamAlbums.js');
const {siteMenu}=await import('../src/lib/siteMenu.js');
const teams=[{id:'a',name:'N3F',slug:'n3f',category:'Seniors féminines',photo_url:'/a.jpg',gallery:['/a1.jpg','/a1.jpg','javascript:x','/a.jpg']},{id:'b',name:'U11 Mixte #1',slug:'u11-mixte-1',category:'AH’KADÉMIE · Éclaireurs',gallery:['/b1.jpg','/b2.jpg','/b3.jpg']},{id:'c',name:'U15F',category:'AH’KADÉMIE · Chasseurs',gallery:[]}];
const posts=[{title:'Loto',category:'Vie du club',team_refs:['a'],gallery:[{url:'/loto.jpg'}]},{title:'Presse',category:'Article de presse',team_refs:['a'],gallery:[{url:'/presse.jpg'}]}];
test('album : photo collective en couverture, sans doublon, ni adresse douteuse, ni page de presse',()=>{
 const albums=teamAlbums(teams,posts);
 assert.deepEqual(albums.map(a=>a.name),['N3F','U11 Mixte #1']);
 assert.deepEqual(albums[0].photos.map(p=>p.url),['/a.jpg','/a1.jpg','/loto.jpg']);
 assert.equal(albums[0].href,'/equipes/n3f');
 assert.equal(teamPhotos(teams[2],posts).length,0);
 assert.deepEqual(albumFamilies(albums).map(f=>f.label),['Seniors','Éclaireurs']);
});
test('photos du jour : toutes les équipes d’abord, jamais deux fois la même, autre choix le lendemain',()=>{
 const albums=teamAlbums(teams,posts),one=dailyPhotos(albums,'2026-12-30',5),two=dailyPhotos(albums,'2026-12-31',5);
 assert.equal(new Set(one.slice(0,2).map(p=>p.team)).size,2);
 assert.equal(new Set(one.map(p=>p.url)).size,5);
 assert.notDeepEqual(one.map(p=>p.url),two.map(p=>p.url));
 assert.deepEqual(dailyPhotos([],'2026-12-30',5),[]);
});
test('copie réduite seulement pour les images du serveur du club',()=>{
 const base='https://regie-assets.avignonhandball.fr/files/ab/'+'a'.repeat(64)+'/';
 assert.equal(photoSet(base+'web.webp'),`${base}thumb.webp 360w, ${base}web.webp 1920w`);
 assert.equal(photoSet('/images/slider2.jpg'),undefined);
});
test('la galerie est dans le menu Actualités, sauf menu réglé dans la Régie',()=>{
 assert.ok(siteMenu().find(i=>i.title==='Actualités').links.some(n=>n.href==='/galerie'));
 assert.ok(!siteMenu({configured:true,navigation:[{title:'Actualités',href:'/actualites'}]}).flatMap(i=>i.links).some(n=>n.href==='/galerie'));
});
