import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ownResult} from '../src/lib/homePulse.js';
import {fixtures,bilan} from '../src/lib/horde.js';
import {seasonGames} from '../src/lib/teamSeason.js';
const m={id:'a',team_id:'t',team_side:'away',match_date:'2026-12-12',home_name:'PAUC',away_name:'AVIGNON',home_score:37,away_score:24};
test('Match à l’extérieur : score de l’équipe qui reçoit en premier, défaite et buts du club conservés',()=>{
 assert.deepEqual(ownResult(m),{text:'37 – 24',own:24,other:37,outcome:'loss'});
 const rows=fixtures([m],[],{},'2026-12-30'),total=bilan(rows);
 assert.equal(rows[0].score,'37 – 24');
 assert.deepEqual([total.scored,total.against,total.loss],[24,37,1]);
 const [g]=seasonGames([m]);
 assert.deepEqual([g.score,g.a,g.b,g.d],['37 – 24',24,37,-13]);
});
test('Cartes et records : aucun score remis dans l’ordre « notre équipe d’abord »',()=>{
 const read=p=>readFileSync(new URL('../src/components/site/'+p,import.meta.url),'utf8');
 assert.match(read('MatchList.tsx'),/<b>\{m\.home_score\} – \{m\.away_score\}<\/b>/);
 assert.doesNotMatch(read('MatchList.tsx'),/\{own\} – \{other\}/);
 assert.match(read('SeasonPanel.jsx'),/<strong>\{g\.score\}<\/strong>/);
});
