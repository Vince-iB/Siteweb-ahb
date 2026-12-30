import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const ui=readFileSync(new URL('../src/components/site/ClubLife.tsx',import.meta.url),'utf8').split('function ConventionClub(')[1].split('function ConventionDescription(')[0];
test('un club avec une adresse http(s) devient un lien, les autres restent sans lien',()=>{
 assert.match(ui,/\^https\?:/);assert.match(ui,/site\?<a [^>]*target="_blank" rel="noopener noreferrer"/);assert.match(ui,/:<div className=\{look\}>/);
});
