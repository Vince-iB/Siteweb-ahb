import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {venueLabel} from '../src/lib/venueLabel.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('lieu harmonisé sans modifier les données ni les accents',()=>{
 for(const name of ['ANDRÉ GIMARD','ANDRE GIMARD','andré gimard','André Gimard'])assert.equal(venueLabel(name),'André Gimard');
 assert.equal(venueLabel('GYMNASE JEAN-BRUNET'),'Gymnase Jean-Brunet');
 assert.equal(venueLabel('COSEC DE LA VILLE'),'COSEC de la Ville');
 assert.equal(venueLabel(undefined),'');
});
test('les deux résumés seulement adoptent le nouveau mode, résultat et score séparés',()=>{
 const page=read('src/app/equipes/[id]/page.tsx'),cards=read('src/components/site/MatchList.tsx');
 assert.equal((page.match(/<MatchList summary/g)||[]).length,2);
 assert.match(cards,/summary&&focused&&outcome/);
 assert.match(cards,/!summary&&<small>Notre équipe/);
 assert.match(cards,/venueLabel\(m.venue\|\|m.city\)/);
 assert.match(cards,/summary&&focused\?" ah-team-summary-match"/);
});
test('pastille repas dans la ligne agenda, avant le lieu et hors condition de score',()=>{
 const page=read('src/app/matchs/[id]/page.tsx'),css=read('src/app/refonte-111.css');
 assert.ok(page.indexOf('ah-match-utility')<page.indexOf('ah-match-meal-wrap'));
 assert.ok(page.indexOf('ah-match-meal-wrap')<page.lastIndexOf('<DeferredFacts'));
 assert.match(page,/\}\s*<div className="ah-match-meal-wrap"/);
 assert.match(page,/width=\{100\} height=\{100\}/);
 assert.match(css,/\.ah-match-detail-page \.ah-match-meal-wrap\{[^}]*translateY/);
});
