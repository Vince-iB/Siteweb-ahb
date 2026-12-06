import {test} from 'node:test';
import assert from 'node:assert/strict';
import {organisationRows} from '../src/lib/publicClubLayout.js';
import {comparePendingRounds,compareCalendarMatches} from '../src/lib/weekModel.js';
import {readFileSync} from 'node:fs';
test('Organigramme: lignes et positions numériques, catégories historiques et personnalisées',()=>{
 const p=[{id:'a',staff_id:'a',name:'A',section:'coaches',org_row:3,sort_order:2,team_refs:['U15']},{id:'b',staff_id:'b',name:'B',section:'coach1',sort_order:2},{id:'c',staff_id:'c',name:'C',section:'coaches',org_row:1,sort_order:1},{id:'d',staff_id:'d',name:'D',section:'coach2'},{id:'a2',staff_id:'a',name:'A',section:'coaches',org_row:3,sort_order:3,role:'Coach',team_refs:['U17']},{id:'e',name:'E',section:'custom-com',org_row:4,sort_order:1}];
 const rows=organisationRows(p,'coaches');assert.deepEqual(rows.map(r=>[r.row,r.members.map(m=>m.id)]),[[1,['c','b']],[2,['d']],[3,['a']]]);assert.deepEqual(rows[2].members[0].team_refs,['U15','U17']);assert.deepEqual(rows[2].members[0].titles,['Coach']);assert.equal(organisationRows(p,'custom-com')[0].row,4);assert.deepEqual(organisationRows(p,'ca'),[]);
});
test('Journées en attente triées numériquement, inconnues à la fin, saison complète également',()=>{const p=[{id:'1',round_name:'Journée 13'},{id:'2',round_name:'Journée 9'},{id:'3',round_name:'Journée 11'},{id:'4',round_name:'Journée 12'},{id:'5',round_name:'Tour inconnu'}];assert.deepEqual([...p].sort(comparePendingRounds).map(x=>x.id),['2','3','4','1','5']);assert.deepEqual([...p,{id:'6',match_date:'2026-12-10'}].sort(compareCalendarMatches).map(x=>x.id),['6','2','3','4','1','5']);});
test('Ec​​usson de secours utilisé pour les logos absents et erronés',()=>{const c=readFileSync(new URL('../src/components/site/Crest.tsx',import.meta.url),'utf8');assert.match(c,/valid&&!failed\?url:'\/images\/club-generique.svg'/);assert.match(c,/onError=\{\(\)=>setFailed\(true\)\}/);assert.match(readFileSync(new URL('../public/images/club-generique.svg',import.meta.url),'utf8'),/<svg/);});
