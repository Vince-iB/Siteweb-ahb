import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {richRuns,plainRichText,hasRichText} from '../src/lib/richDescription.js';
test('legacy text and markup stay inert; supported formatting nests',()=>{
 const raw='Une équipe\n<script>alert(1)</script>';assert.equal(plainRichText(raw),raw);
 const runs=richRuns('[ah:b]Un [ah:c:#aabbcc]clan[/ah][/ah] !');assert.equal(runs[1].style.color,'#aabbcc');assert.equal(runs[1].style.fontWeight,700);assert.equal(runs[2].style.fontWeight,undefined);
 assert.equal(plainRichText('[ah:f:url(javascript:1)]texte[/ah]'),'[ah:f:url(javascript:1)]texte[/ah]');
 assert.equal(hasRichText('texte'),false);
});
test('photo and coach layout separated from description; scoped match cards',()=>{
 const s=readFileSync(new URL('../src/app/equipes/[id]/page.tsx',import.meta.url),'utf8');assert.match(s,/ah-team-balanced/);assert.match(s,/<\/section>\{t.description&&<section className="ah-team-description"/);assert.match(s,/teamContext=\{id\}/);
});

import {cardSide} from '../src/lib/teamCardSide.js';
test('Phase 2 preview: only exact known team identity; no guessed results',()=>{
 const known={team_id:'a',team_side:'away',away_name:'AVENIR 84',away_logo:'logoA',home_name:'B',home_logo:'logoB'};
 const m={team_id:'a',team_side:'unknown',home_name:'AVENIR 84',home_logo:'logoA',away_name:'C',away_logo:'logoC',home_score:null,away_score:null};
 assert.equal(cardSide(m,[known]),'home');
 assert.equal(cardSide({...m,home_logo:'other'},[known]),'unknown');
 assert.equal(cardSide({...m,home_score:2,away_score:1},[known]),'unknown');
 assert.equal(cardSide({...m,team_id:'b'},[known]),'unknown');
});
