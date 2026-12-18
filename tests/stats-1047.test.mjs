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
import {phaseGroups,phaseBoundaries} from '../src/lib/teamSeason.js';
const mk=(id,pool,phase,date,score,source='champ')=>({id,source_id:source,source_url:`https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/test-1/poule-${pool}/rencontre-${id}/`,phase_name:phase,pool_name:'Poule '+pool,match_date:date,team_side:'home',home_score:score,away_score:score});
test('phase 2 visible même avant son premier match et sans classement; historique intact',()=>{const p1=mk('1','9','Phase 1','2026-12-01',23),p2=mk('2','7','Challenge Phase 2',null,null);const groups=phaseGroups([p1,p2],[],'2026-12-18');assert.deepEqual(groups.map(g=>g.id),['7','9']);assert.equal(groups[0].ranking,false);assert.equal(seasonGames([p1,p2]).length,1);});
test('courbe continue entre les phases, sans confondre une coupe parallèle',()=>{const all=[mk('1','9','Phase 1','2026-12-01',23),mk('2','11','Coupe','2026-12-04',20,'cup'),mk('3','9','Phase 1','2026-12-06',30),mk('4','7','Challenge Phase 2','2027-01-03',25)];const games=seasonGames(all),groups=phaseGroups(all);assert.equal(games.length,4);assert.deepEqual(phaseBoundaries(games,groups).map(b=>b.index),[3]);assert.equal(games.filter(g=>g.pool==='9').length,2);});
