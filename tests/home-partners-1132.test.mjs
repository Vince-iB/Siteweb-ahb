import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {drawNext} from '../src/lib/logoDraw.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('chaque partenaire passe une fois avant de revenir, sans doublon à l’écran',()=>{
 for(const n of [5,6,8,11]){const all=Array.from({length:n},(_,i)=>i);let d={shown:all.slice(0,4),waiting:[]};const seen=Array(n).fill(0);
  for(let t=0;t<n*30;t++){d=drawNext(all,d.waiting,d.shown,4);assert.equal(new Set(d.shown).size,4);d.shown.forEach(x=>seen[x]++);}
  assert.ok(Math.max(...seen)-Math.min(...seen)<=1,'répartition '+seen);}
});
test('quatre partenaires ou moins restent tous affichés',()=>{assert.deepEqual(drawNext([1,2,3],[],[],4).shown.sort(),[1,2,3]);assert.deepEqual(drawNext([],[],[],4).shown,[]);});
test('accueil : ni flèches ni titre institutionnel, qui reste sur la page Partenaires',()=>{
 const home=read('src/components/home/PartnersSection.tsx');assert.doesNotMatch(home,/<button|Précédent|Pause/);assert.match(home,/titled=\{false\}/);
 assert.doesNotMatch(read('src/components/site/PartnerDirectory.tsx'),/titled=\{false\}/);
});
