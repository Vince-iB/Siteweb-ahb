import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('la hauteur du carrousel est celle de la plus haute bannière',()=>{
 const hero=read('src/components/home/Hero.tsx'),css=read('src/app/globals.css');
 assert.match(hero,/banners\.filter\(b=>b!==banner\)\.map\(b=><div key=\{b\.id\} className="ah-home-hero-ghost" aria-hidden="true">\{copy\(b,true\)\}/);
 assert.match(hero,/const Title=ghost\?'div':'h1'/);
 assert.match(css,/\.ah-home-hero-stack>\*\{grid-area:1\/1/);
 assert.match(css,/\.ah-home-hero-ghost\{visibility:hidden/);
});
