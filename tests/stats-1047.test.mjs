import {test} from 'node:test';
import assert from 'node:assert/strict';
import {teamTab} from '../src/lib/teamOverview.js';
import {seasonGames,records,trend} from '../src/lib/teamSeason.js';

test('Navigation équipe et anciens liens',()=>{
 for(const key of ['fiche','prochains','resultats','classement','stats']) assert.equal(teamTab(key),key);
 assert.equal(teamTab('unknown'),'fiche');
});
test('Stats, égalité, score nul et forfait',()=>{
 const m={match_date:'2026-12-01',team_side:'away',home_score:0,away_score:0};
 const list=seasonGames([{...m,id:'a'},{...m,id:'b',match_status:'Forfait'}]);
 assert.equal(list.length,1);
 assert.equal(records(list).some(r=>r.title==='Plus large victoire'),false);
 assert.deepEqual(records([]),[]);
});
test('Tendance sur les cinq dernières rencontres',()=>{
 assert.deepEqual(trend([1,2,3,4,5,6].map(a=>({a})),'a'),[null,null,null,null,3,4]);
});