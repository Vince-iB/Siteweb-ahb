import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync as read} from 'node:fs';
const source=p=>read(new URL('../'+p,import.meta.url),'utf8');
test('présentation des labels, sans date de labellisation',()=>{let s=source('src/app/labels/page.tsx');assert.match(s,/getPublicLabels/);assert.match(s,/rows.map/);assert.match(s,/short_description/);assert.doesNotMatch(s,/award_year|2025|2027/);assert.match(source('src/lib/siteMenu.js'),/Nos labels/);});
test('page publique fond ivoire et nuit, sans rappel sur l’accueil (retour de Vince)',()=>{assert.match(source('src/app/labels/labels.css'),/ah-label-feature--reverse/);assert.doesNotMatch(source('src/app/page.tsx'),/ah-home-labels-link/);});
