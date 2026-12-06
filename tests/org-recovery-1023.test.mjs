import {test} from 'node:test';
import assert from 'node:assert/strict';
import {organisationCategories} from '../src/lib/orgCategories.js';
import {organisationRows} from '../src/lib/publicClubLayout.js';
import {readFileSync} from 'node:fs';
test('Coachs reassigned to canonical category stay visible even with incomplete settings',()=>{
 const people=[{id:'one',section:'coaches',name:'A',org_row:2,sort_order:1},{id:'two',section:'coach1',name:'B'}];
 const categories=organisationCategories({orgCategories:[{id:'bureau',title:'Bureau'}]},people);
 assert.equal(categories.filter(c=>c.id==='coaches').length,1);
 assert.deepEqual(organisationRows(people,'coaches').map(r=>r.members.map(m=>m.id)),[['two'],['one']]);
});
test('Legacy category aliases and configured custom order are preserved without duplicate groups',()=>{
 const cats=organisationCategories({orgCategories:[{id:'custom-com',title:'Commission'},{id:'coach2',title:'Encadrants'},{id:'coach1',title:'Old'}]},[{section:'custom-autre'}]);
 assert.deepEqual(cats.map(c=>c.id),['custom-com','coaches','bureau','ca','benevoles','custom-autre']);
 assert.equal(cats[1].title,'Encadrants');
 assert.equal(organisationCategories({},[],['coach2','bureau'])[0].id,'coaches');
});
test('ClubLife is a Next client component from its first statement',()=>assert.match(readFileSync(new URL('../src/components/site/ClubLife.tsx',import.meta.url),'utf8'),/^'use client';/));
