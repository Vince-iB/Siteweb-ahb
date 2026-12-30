import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('Rafraîchir une page ne doit pas l’ancrer sur le bas de page',()=>{
 const css=fs.readFileSync(new URL('../src/app/loading.css',import.meta.url),'utf8');
 assert.match(css,/\.ah-club-loader,\s*\.ah-trail,\s*body footer\s*\{\s*overflow-anchor:\s*none/);
});
