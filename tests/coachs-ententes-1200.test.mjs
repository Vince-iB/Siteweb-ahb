import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guestCoaches,organisationRows} from '../src/lib/publicClubLayout.js';
import {organisationCategories} from '../src/lib/orgCategories.js';
const people=[
 {id:'1',staff_id:'a',name:'A',section:'coaches',team_refs:['n3']},
 {id:'a-m',staff_id:'a',name:'A',section:'ententes',club_name:'Mazan',team_refs:['u17']},
 {id:'b-s',staff_id:'b',name:'B',section:'ententes',club_name:'Sorgues',team_refs:['u17']}
];
test('Une personne peut figurer dans « Coachs » et dans « Coachs des ententes », sans mélanger ses équipes',()=>{
 assert.deepEqual(organisationRows(people,'coaches').flatMap(r=>r.members).map(p=>[p.name,p.team_refs]),[['A',['n3']]]);
 assert.deepEqual(guestCoaches(people).map(p=>[p.name,p.club_name]),[['A','Mazan'],['B','Sorgues']]);
 assert.deepEqual(guestCoaches(undefined),[]);
});
test('Le groupe suit « Coachs » et ne devient pas une catégorie réglable',()=>{
 assert.ok(!organisationCategories({},people).some(c=>c.id==='ententes'));
 assert.match(readFileSync(new URL('../src/components/site/ClubLife.tsx',import.meta.url),'utf8'),/id==='coaches'&&<GuestCoaches/);
});
