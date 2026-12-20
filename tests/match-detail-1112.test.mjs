import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const before=read('src/components/site/BeforeMatch.jsx'), season=read('src/components/site/SeasonPanel.jsx'), css=read('src/app/refonte-111.css');
test('forme en ligne du comparatif, dans le bon ordre domicile extérieur',()=>{
 assert.match(before,/<tbody>[\s\S]*<Form team=\{match.team_id\} pool=\{id\} names=\{pair.map\(t=>t.federal_name\)\}\/>[\s\S]*<\/tbody>/);
 assert.match(season,/return <tr className="ah-match-form-row"><td><FormBadges data=\{data\} values=\{data\?\.form\?\.\[names\[0\]\]\}\/>.*names\[1\]/);
});
test('forme chargée automatiquement, résultat réel et état indisponible distinct',()=>{
 const form=season.slice(season.indexOf('const formLabels='));
 assert.match(form,/usePool\(team,pool,true\)/);
 assert.match(form,/values.slice\(-5\)/);
 assert.match(form,/Chargement…/); assert.match(form,/Indisponible/);
 assert.doesNotMatch(form,/<details/);
});
test('contraste limité à la fiche rencontre, couleurs V N D',()=>{
 const style=css.slice(css.indexOf('/* v1.1.12'));
 assert.match(style,/\.ah-match-detail-page \.ah-match-action\{background:#294b73/);
 assert.match(style,/\.ah-match-detail-page \.ah-before-match \.ah-duel tbody tr:nth-child\(even\)\{background:#203d60/);
 for(const code of ['V','N','D'])assert.ok(style.includes('[data-form="'+code+'"]'));
 assert.doesNotMatch(style, /\.ah-team-page|ah-match-meal/);
});
