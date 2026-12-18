import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const ui=readFileSync(new URL('../src/components/site/ClubLife.tsx',import.meta.url),'utf8');
test('badge restricted to convention facilities in both layouts',()=>{
 assert.equal([...ui.matchAll(/f\.facility_type==='convention'&&<small[^>]*>Entente Avenir 84<\/small>/g)].length,2);
});
