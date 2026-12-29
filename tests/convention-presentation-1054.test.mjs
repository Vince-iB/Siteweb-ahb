import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Présentation des conventions dédiée à la page, sans modifier la fiche équipe',()=>{
 const s=read('src/components/site/ClubLife.tsx'),css=read('src/app/globals.css'),visual=read('src/components/site/VisualPage.tsx');
 assert.match(s,/const fullPage=!teamId/);assert.match(s,/ah-convention-content/);assert.match(s,/ah-convention-timeline/);
 assert.match(css,/\.ah-convention-card\s*\{/);assert.match(css,/\.ah-convention-club-logo\s*\{/);assert.match(css,/@media\(min-width:900px\)/);
 // La page Conventions prend désormais le fond premium commun à toutes les pages hors accueil.
 assert.match(visual,/slug!=='accueil'\?'ah-premium'/);assert.match(read('src/app/premium.css'),/\.ah-premium\s*\{/);
});
test('Logo réel du club ou blason neutre uniquement, sans invention',()=>{
 const s=read('src/components/site/ClubLife.tsx').split('function ConventionClub(')[1].split('function ConventionDescription(')[0];
 assert.match(s,/safeImage\(club.logo_url,''\)/);assert.match(s,/club-generique\.svg/);assert.match(s,/onError=\{\(\)=>setFailed\(true\)\}/);
 assert.doesNotMatch(s,/handball-vaucluse\.com|fond2\.png|logo-club\.png/);assert.match(s,/\{club.name\}/);
});
