import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {cleanCode,isUuid,itemLabel,mediaLabel,videoIndex} from '../src/lib/matchVideos.js';
import {siteMenu} from '../src/lib/siteMenu.js';
const read=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
test('icône : vidéo d’abord, photos sinon, rien si la lecture échoue',()=>{
 assert.equal(mediaLabel({videos:2,photos:1}),'Vidéo');assert.equal(mediaLabel({videos:0,photos:1}),'Photos');assert.equal(mediaLabel({}),'');
 for(const v of [null,undefined,'x',{matches:3}])assert.deepEqual(videoIndex(v),{matches:{},teams:{}});
});
test('code nettoyé, identifiants contrôlés, boutons toujours nommés',()=>{
 assert.equal(cleanCode(' loup\n2026 '),'loup2026');assert.equal(cleanCode({}),'');assert.equal(cleanCode('x'.repeat(200)).length,80);assert.ok(!isUuid("x' or 1=1"));
 assert.equal(itemLabel({title:' ',kind:'photo'}),'Voir les photos');assert.equal(itemLabel({title:'1re mi-temps',kind:'video'}),'1re mi-temps');
});
test('menu, icône sur les cartes et l’accueil, adresse jamais envoyée à la page',()=>{
 assert.ok(siteMenu().find(i=>i.title==='Actualités').links.some(n=>n.href==='/videos'));
 assert.match(read('components/site/MatchList.tsx'),/#videos/);assert.match(read('components/home/HomePulse.tsx'),/mediaLabel\(m\)/);
 assert.ok(!/\.url\b/.test(read('components/site/VideoRoom.tsx')));assert.match(read('app/api/videos/route.ts'),/httpOnly:true/);
});
