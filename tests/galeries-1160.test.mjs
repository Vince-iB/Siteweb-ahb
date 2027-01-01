import test from 'node:test';import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
registerHooks({resolve(s,c,next){return s==='./sitePresentation'?next('./sitePresentation.ts',c):next(s,c);}});
const {albumFamilies,clubAlbums,dailyPhotos,photoSet,smallPhoto,wallRows,teamAlbums,teamPhotos}=await import('../src/lib/teamAlbums.js');
const {clawFrames,fills,transitionAt}=await import('../src/lib/photoTransitions.js');
const {photoDisplay,pickedPhotos}=await import('../src/lib/photoDisplay.js');
const {siteMenu}=await import('../src/lib/siteMenu.js');
const teams=[{id:'a',name:'N3F',slug:'n3f',category:'Seniors féminines',photo_url:'/a.jpg',gallery:['/a1.jpg','/a1.jpg','javascript:x','/a.jpg']},{id:'b',name:'U11 Mixte #1',slug:'u11-mixte-1',category:'AH’KADÉMIE · Éclaireurs',gallery:['/b1.jpg','/b2.jpg','/b3.jpg','/b4.jpg']},{id:'c',name:'U15F',category:'AH’KADÉMIE · Chasseurs',gallery:[]}];
test('album : photo collective en couverture, sans doublon, ni adresse douteuse',()=>{
 const albums=teamAlbums(teams);
 assert.deepEqual(albums.map(a=>a.name),['N3F','U11 Mixte #1']);
 assert.deepEqual(albums[0].photos.map(p=>p.url),['/a.jpg','/a1.jpg']);
 assert.equal(albums[0].href,'/equipes/n3f');
 assert.equal(teamPhotos(teams[2]).length,0);
 assert.deepEqual(albumFamilies(albums).map(f=>f.label),['Seniors','Éclaireurs']);
});
test('photos du jour : toutes les équipes d’abord, jamais deux fois la même, autre choix le lendemain',()=>{
 const albums=teamAlbums(teams),one=dailyPhotos(albums,'2026-12-30',5),two=dailyPhotos(albums,'2026-12-31',5);
 assert.equal(new Set(one.slice(0,2).map(p=>p.team)).size,2);
 assert.equal(new Set(one.map(p=>p.url)).size,5);
 assert.notDeepEqual(one.map(p=>p.url),two.map(p=>p.url));
 assert.deepEqual(dailyPhotos([],'2026-12-30',5),[]);
});
test('copie réduite seulement pour les images du serveur du club',()=>{
 const base='https://regie-assets.avignonhandball.fr/files/ab/'+'a'.repeat(64)+'/';
 assert.equal(photoSet(base+'web.webp'),`${base}thumb.webp 360w, ${base}web.webp 1920w`);
 assert.equal(smallPhoto(base+'original.jpg'),base+'thumb.webp');assert.equal(smallPhoto('/images/a.jpg'),'/images/a.jpg');
 assert.equal(photoSet('/images/slider2.jpg'),undefined);
});
test('la galerie est dans le menu Actualités, sauf menu réglé dans la Régie',()=>{
 assert.ok(siteMenu().find(i=>i.title==='Actualités').links.some(n=>n.href==='/galerie'));
 assert.ok(!siteMenu({configured:true,navigation:[{title:'Actualités',href:'/actualites'}]}).flatMap(i=>i.links).some(n=>n.href==='/galerie'));
});
test('mur : trois rangées pleines même avec peu de photos, chaque photo mène à son album',()=>{
 const albums=teamAlbums(teams),rows=wallRows(albums);
 assert.equal(rows.length,3);for(const row of rows){assert.ok(row.length>=7);for(const p of row)assert.equal(albums[p.album].photos[p.photo].url,p.url);}
 assert.deepEqual(wallRows([]),[]);
});
test('transitions : la griffe une fois sur deux, départ caché et arrivée sur la photo entière',()=>{
 assert.deepEqual([1,2,3,4,5,6,7,8].map(n=>transitionAt(n).name),['griffe','patte','griffe','volet','griffe','zoom','griffe','patte']);
 const frames=clawFrames(),points=f=>f.clipPath.slice(8,-1).split(',').map(p=>p.split(' ').map(parseFloat));
 assert.ok(points(frames[0]).every(([,y])=>y===0));
 const end=points(frames.at(-1)),bottom=end.filter(([,y])=>y===100).map(([x])=>x),top=end.filter(([,y])=>y===0).map(([x])=>x);
 assert.ok(Math.min(...bottom)<=-18&&Math.max(...bottom)>=100&&Math.min(...top)<=0&&Math.max(...top)>=118);
 assert.ok(frames.every(f=>points(f).length===points(frames[0]).length));
 assert.equal(fills(4/3,16/9),true);assert.equal(fills(3/4,16/9),false);assert.equal(fills(4/3,390/844),false);
});
test('galeries libres : première famille, photos douteuses et galeries vides écartées',()=>{
 const free=clubAlbums([{id:'l',slug:'loto-2026',title:'Loto 2026',event_date:'2026-12-12',gallery:['/l1.jpg','/l1.jpg','javascript:x'],posts:[]},{id:'v',slug:'vide',title:'Vide',gallery:[],posts:[]}]);
 assert.deepEqual(free.map(a=>[a.name,a.href,a.photos.length]),[['Loto 2026','/galerie/loto-2026',1]]);
 assert.deepEqual(albumFamilies([...teamAlbums(teams),...free]).map(f=>f.label),['La vie du club','Seniors','Éclaireurs']);
});
test('réglages d’affichage : valeurs sûres, photos choisies encore en ligne, en tête du mur',()=>{
 assert.deepEqual(photoDisplay(null),{picks:[],count:9,speed:'normale'});assert.deepEqual(photoDisplay({picks:['/a.jpg',3],count:99,speed:'folle'}),{picks:['/a.jpg'],count:15,speed:'normale'});
 const albums=teamAlbums(teams),picked=pickedPhotos(albums,['/b2.jpg','/retiree.jpg','/a.jpg']);
 assert.deepEqual(picked.map(p=>[p.url,p.team]),[['/b2.jpg','U11 Mixte #1'],['/a.jpg','N3F']]);
 const [row]=wallRows(albums,picked);assert.deepEqual(row.slice(0,2).map(p=>p.url),['/b2.jpg','/a.jpg']);for(const p of row)assert.equal(albums[p.album].photos[p.photo].url,p.url);
});
