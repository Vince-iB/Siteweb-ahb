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
