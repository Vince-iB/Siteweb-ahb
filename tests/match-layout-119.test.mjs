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
test('les deux résumés et les deux listes équipe partagent le modèle validé',()=>{
 const page=read('src/app/equipes/[id]/page.tsx'),cards=read('src/components/site/MatchList.tsx');
 assert.equal((page.match(/<MatchList summary/g)||[]).length,5);
 assert.match(page,/<MatchList summary matches=\{next\}[^>]*origin=\{teamOrigin\(slug,'prochains'\)\}/);
 assert.match(page,/<MatchList summary matches=\{results\}[^>]*origin=\{teamOrigin\(slug,'resultats'\)\}/);
 assert.match(cards,/summary&&focused&&outcome/);
 assert.match(cards,/!summary&&<small>Équipe qui reçoit/);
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

test('les résumés ont deux colonnes égales sur tous les écrans et le fond nuit est limité aux deux fiches',()=>{
 const css=read('src/app/refonte-111.css');
 const rules=[...css.matchAll(/\.ah-team-page \.ah-match-grid>\.ah-match-card-v111\.ah-team-summary-match\{([^}]+)\}/g)];
 assert.equal(rules.length,2);
 for(const rule of rules)assert.match(rule[1],/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/\.ah-team-page,\.ah-match-detail-page\{flex:1;background:radial-gradient\(ellipse at 54% 0%,#223d63 0%,#101f37 55%,#0b1930 100%\)\}/);
 assert.match(css,/\.ah-match-detail-page \.ah-match-meal-link\{[^}]*width:230px/);
 assert.match(css,/\.ah-team-page \.ah-team-section>h2\{color:#fff5e0\}/);
});
