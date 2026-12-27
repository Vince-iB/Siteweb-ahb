import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {nextMatchWeek} from '../src/lib/weekModel.js';import {MAX_AGE_MS,pickRead} from '../src/lib/cachePolicy.js';
const m=(match_date,extra={})=>({match_date,home_score:null,away_score:null,team_id:'a',...extra});
test('Calendrier : semaine en cours s’il reste un match, sinon prochaine semaine jouée',()=>{
 const rows=[m('2026-12-19'),m('2027-01-16'),m('2027-01-09'),m('2027-01-02',{home_score:20,away_score:19})];
 assert.equal(nextMatchWeek(rows,'','2026-12-27'),'2027-01-04');
 assert.equal(nextMatchWeek([...rows,m('2026-12-27')],'','2026-12-27'),'2026-12-21');
});
test('Calendrier : équipe choisie, journée sans date et absence de match',()=>{
 const rows=[m('2027-01-09'),m(null,{team_id:'b',round_week:'2027-02-01'}),m(null,{team_id:'c'})];
 assert.equal(nextMatchWeek(rows,'b','2026-12-27'),'2027-02-01');
 assert.equal(nextMatchWeek(rows,'c','2026-12-27'),'2026-12-21');
 assert.equal(nextMatchWeek([],'','2026-12-27'),'2026-12-21');
});
test('Mémoire : valeur récente servie, valeur trop ancienne relue, erreur transmise',async()=>{
 const entry={at:1000,value:'ancien'};let reads=0;const load=async()=>{reads++;return 'frais'};
 assert.equal(await pickRead(entry,1000+MAX_AGE_MS,load),'ancien');assert.equal(reads,0);
 assert.equal(await pickRead(entry,1001+MAX_AGE_MS,load),'frais');
 await assert.rejects(pickRead(entry,1001+MAX_AGE_MS,async()=>{throw Error('base')}));
});
test('Attestation toujours lue en direct et fonctions exécutées à Paris',()=>{
 assert.match(fs.readFileSync('src/lib/site.ts','utf8'),/liveRpc\('rpc\/ah_site_certificate_public'\)/);
 assert.deepEqual(JSON.parse(fs.readFileSync('vercel.json','utf8')).regions,['cdg1']);
});
