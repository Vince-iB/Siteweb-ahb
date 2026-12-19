import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('AH Week-end uses explicit global classes with definitions in the root stylesheet',()=>{
 const source=read('src/components/home/HomePulse.tsx'),css=read('src/app/globals.css')+read('src/app/refonte-111.css'),layout=read('src/app/layout.tsx');
 assert.match(layout,/import "\.\/globals\.css"/);
 assert.doesNotMatch(source,/HomePulse\.module\.css|className=\{styles\./);
 for(const [,name] of source.matchAll(/className="(ah-weekend-[a-z-]+)"/g))assert.ok(css.includes('.'+name),name);
 for(const state of ['time','win','loss','draw','unknown'])assert.ok(css.includes('.ah-weekend-'+state));
 assert.match(css,/\.ah-weekend-columns\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/@media\(max-width:800px\)[^\n]*\.ah-weekend-columns\{grid-template-columns:minmax\(0,1fr\)/);
});
