import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {bannerLayers,focalPoint,pointerShift} from '../src/lib/bannerDepth.js';
const url='https://regie-assets.avignonhandball.fr/files/aa/loups/web.webp',read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('une bannière sans relief reste une image simple',()=>{
 for(const b of [undefined,{},{relief:null},{relief:[]},{relief:'x'},{relief:[null,{url:'javascript:x'},{url:'//ailleurs.fr/a.png'}]}])assert.deepEqual(bannerLayers(b),[]);
});
test('trois images au plus, réglages bornés, téléphone à part',()=>{
 const four=[1,2,3,4].map(()=>({url}));assert.deepEqual(bannerLayers({relief:four}).map(l=>l.depth),[1,2,3]);assert.equal(bannerLayers({relief:[{url}]})[0].depth,2);
 const [a,b]=bannerLayers({relief:[{url,x:60,y:0,size:90},{url,x:80,size:900,px:20,psize:120,alive:false}]});
 assert.deepEqual([a.x,a.px,a.psize,a.auto,a.alive,a.depth],[60,35,86,true,true,1]);assert.deepEqual([b.size,b.px,b.psize,b.auto,b.alive,b.depth],[200,20,120,false,false,2]);
});
test('souris : de -1 à 1',()=>assert.deepEqual([pointerShift(0,0,100),pointerShift(50,0,100),pointerShift(300,0,100),pointerShift(1,0,0)],[-1,0,1,0]));
test('le cadre garde les proportions de la Régie et le mouvement s’arrête si la personne le demande',()=>{
 const css=read('src/app/globals.css');assert.match(css,/--h:min\(var\(--w\)\*\.34635,100cqh\)/);assert.match(css,/min-height:min\(34\.635vw,max\(665px,80svh\)\)/);assert.deepEqual([focalPoint('top'),focalPoint('20% 0%'),focalPoint()],[[50,0],[20,0],[50,50]]);
 assert.match(css,/prefers-reduced-motion:reduce\)\{\.ah-hero-back,\.ah-hero-scene img\.is-alive\{animation:none/);
});
test('deux versions d’un même décor se fondent sans bouger',()=>{
 const hero=read('src/components/home/Hero.tsx');
 assert.ok(hero.indexOf('ah-hero-back')<hero.indexOf("key={banner?.id||'fixed'}"),'le mouvement du fond est commun à toutes les bannières');
 assert.match(hero,/custom=\{effect==='fade'\?seconds:0\}/);
});
