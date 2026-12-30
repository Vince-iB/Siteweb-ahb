import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {campaign,cleanExperience,depthBucket,timeBucket,vital} from '../src/lib/experienceModel.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('mesures : des tranches, jamais une valeur précise',()=>{
 assert.deepEqual([0,9999,10000,59999,60000,180000].map(timeBucket),['t1','t1','t2','t3','t4','t5']);
 assert.deepEqual([.1,.25,.6,1.2].map(depthBucket),['d1','d2','d3','d4']);
 assert.deepEqual([vital('v',2500),vital('v',4001),vital('i',201),vital('s',.05)],['v1','v3','i2','s1']);
 assert.equal(campaign('affiche-loto'),'affiche-loto');for(const v of [null,'','A','a b','a@b.fr'])assert.equal(campaign(v),'');
});
test('lot reçu : tout ce qui n’est pas prévu est écarté',()=>{
 const id='11111111-1111-4111-8111-111111111111',good=[{k:'flow',a:'@google',b:'/'},{k:'page',p:'/',m:'t1',d:'mobile'},{k:'champ',f:'contact',q:'email'},{k:'via',i:'loto'},{k:'expo',i:id,n:'12'}];
 assert.deepEqual(cleanExperience(good.map(x=>({...x,mail:'a@b.fr'}))),good);
 assert.deepEqual(cleanExperience([null,5,{k:'flow',a:'/',b:'/'},{k:'flow',a:'https://x.fr',b:'/'},{k:'page',p:'/',m:'t1',d:'montre'},{k:'champ',f:'contact',q:'a@b.fr'},{k:'expo',i:id,n:'0'},{k:'expo',i:id,n:'9999'},{k:'autre'}]),[]);
 assert.deepEqual(cleanExperience({}),[]);assert.equal(cleanExperience(Array(90).fill(good[0])).length,60);
});
test('respect du visiteur : robots, refus et contenu des champs exclus',()=>{
 const s=read('src/lib/stats.ts'),t=read('src/components/site/ExperienceTracker.tsx'),r=read('src/app/api/experience/route.ts');
 assert.match(read('src/lib/pageMetrics.js'),/navigator\.webdriver/);assert.match(read('src/components/site/PageViewTracker.tsx'),/notCounted\(\)/);
 assert.doesNotMatch(s,/el\?\.value/);assert.match(t,/statsAllowed/);
 assert.match(r,/sec-gpc/);assert.doesNotMatch(r,/x-forwarded-for|cookies\(/);
 assert.match(read('src/app/[slug]/page.tsx'),/compter=non/);
});
