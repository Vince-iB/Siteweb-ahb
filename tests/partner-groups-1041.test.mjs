import {test} from 'node:test';
import assert from 'node:assert/strict';
import {groupPartners,institutionalRank} from '../src/lib/partnerGroups.js';
test('institutional identities are separate; financial tiers and featured flags never determine order',()=>{
 const items=[{name:'La Pizza',tier:'major',featured:true},{name:'Région Sud'},{name:'Ville d’Avignon',tier:'standard'},{name:'Courtepaille',tier:'standard'},{name:'Département de Vaucluse'}];
 const g=groupPartners(items);
 assert.deepEqual(g.institutional.map(p=>p.name),['Ville d’Avignon','Département de Vaucluse','Région Sud']);
 assert.deepEqual(g.other.map(p=>p.name),['Courtepaille','La Pizza']);
 assert.equal(institutionalRank('Avignon Pizza'),-1);
 assert.equal(institutionalRank('Avignon'),0);
 assert.deepEqual(groupPartners([]),{institutional:[],other:[]});
 assert.equal(items.length,5);
});
