import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('home transition layers are decorative, scoped and responsive',()=>{
 const css=read('src/app/globals.css'),hero=read('src/components/home/Hero.tsx'),pulse=read('src/components/home/HomePulse.tsx'),visual=read('src/components/site/VisualPage.tsx');
 assert.match(hero,/ah-home-hero-figures/);
 assert.match(hero,/ah-home-hero-credit/);
 assert.match(pulse,/ah-weekend-frame/);
 assert.match(pulse,/ah-weekend-card/);
 assert.match(visual,/slug==='accueil'&&!studio\?'ah-home-page'/);
 assert.match(css,/\.ah-home-page[^\n]+margin-top:-72px/);
 assert.match(css,/\.ah-home-page[^\n]+margin-top:-25px/);
 assert.match(css,/\.ah-weekend-card::before,\.ah-weekend-card::after[^\n]+pointer-events:none/);
 assert.match(css,/\.ah-weekend-desktop-extra\{display:none\}/);
 assert.match(css,/grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
});
