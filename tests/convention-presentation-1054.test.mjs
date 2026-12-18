import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Présentation des conventions dédiée à la page, sans modifier la fiche équipe',()=>{
 const s=read('src/components/site/ClubLife.tsx'),css=read('src/app/globals.css'),visual=read('src/components/site/VisualPage.tsx');
 assert.match(s,/const fullPage=!teamId/);assert.match(s,/ah-convention-content/);assert.match(s,/ah-convention-timeline/);
 assert.match(css,/\.ah-convention-card\s*\{/);assert.match(css,/\.ah-convention-club-logo\s*\{/);assert.match(css,/@media\(min-width:900px\)/);
 assert.match(visual,/slug==='conventions'\?'ah-conventions-page'/);
});
test('Logo réel du club uniquement : le nom reste visible sans image ni remplacement',()=>{
 const s=read('src/components/site/ClubLife.tsx').split('function ConventionClub(')[1].split('function ConventionDescription(')[0];
 assert.match(s,/safeImage\(club.logo_url,''\)/);assert.match(s,/hasLogo&&<img src=\{logo\}/);assert.match(s,/onError=\{\(\)=>setFailed\(true\)\}/);
 assert.doesNotMatch(s,/handball-vaucluse\.com|fond2\.png|logo-club\.png/);assert.match(s,/\{club.name\}/);
});
