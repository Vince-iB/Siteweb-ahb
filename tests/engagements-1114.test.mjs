import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Engagements: data and related news, no mock photos',()=>{let s=read('src/app/un-club-engage/page.tsx');assert.match(s,/getPublicEngagements/);assert.match(s,/a\.news/);assert.match(s,/a\.cover_url/);assert.match(s,/a\.key_figures/);assert.doesNotMatch(s,/getStageContent/);});
test('Certificate served only by gated route, not a public asset',()=>{assert.equal(existsSync(new URL('../public/images/labels/attestation.pdf',import.meta.url)),false);const s=read('src/app/images/labels/attestation.pdf/route.ts');assert.match(s,/getPublicCertificate/);assert.match(s,/status:404/);assert.match(s,/no-store/);});
