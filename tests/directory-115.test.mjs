import {test} from 'node:test';
import assert from 'node:assert/strict';
import {academyStage} from '../src/lib/academyStage.js';
import {categoryOf,groupPartners,orderedPartners,partnerCategories} from '../src/lib/partnerGroups.js';
test('exact academy age groups override legacy group labels',()=>{
 for(const [name,expected] of [['Babyhand','louveteaux'],['U9 Mixte','louveteaux'],['U11 Mixte #1','eclaireurs'],['U13F','eclaireurs'],['U15M ELITE','chasseurs'],['U17F FRANCE','chasseurs'],['U18M FRANCE','chasseurs'],['Beach Handball','']])assert.equal(academyStage({name,group:'AH’Kadémie Éclaireurs'}),expected);
});
test('explicit categories override aliases and ranked categories sort by level then name',()=>{
 const p=(name,tier)=>({name,tier,categoryId:'commerciaux',categoryRanked:true,categoryOrder:20,categoryLabel:'Commerciaux'});
 const list=[p('A','standard'),p('Z','major'),p('B','premium'),p('C','premium')];
 assert.deepEqual(orderedPartners(list).map(x=>x.name),['Z','B','C','A']);
 assert.equal(groupPartners([p("Ville d'Avignon",'major')]).institutional.length,0);
 assert.equal(categoryOf({...p('Test','major'),categoryActive:false}).id,'autres');
 assert.equal(partnerCategories(list).length,1);
});
