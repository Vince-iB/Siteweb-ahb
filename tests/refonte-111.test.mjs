import {test} from 'node:test';
import assert from 'node:assert/strict';
import {homePulse,parisClock} from '../src/lib/homePulse.js';
import {hordeWeekends,hordeInitialWeekend} from '../src/lib/horde.js';
const m=(id,date,time,score=null)=>({id,match_date:date,match_time:time,home_score:score,away_score:score,team_side:'home'});
const rows=[m('old','2026-12-13','15:00',20),m('N3M','2026-12-19','19:00'),m('N3F','2026-12-19','21:00'),m('next','2027-01-09','19:00')];
test('AH week-end : 19 décembre avant et après le premier match, heure de Paris',()=>{
 const before=homePulse(rows,'2026-12-19','19:59'),after=homePulse(rows,'2026-12-19',parisClock(new Date('2026-12-19T19:00Z')));
 assert.deepEqual(before.results.map(r=>r.id),['old']);assert.deepEqual(before.programme.map(r=>r.id),['N3M','N3F']);
 assert.deepEqual(after.results.map(r=>r.id),['N3M']);assert.equal(after.scoreCount,0);assert.deepEqual(after.programme.map(r=>r.id),['N3F']);
});
test('les résultats restent visibles pendant la trêve',()=>{assert.equal(homePulse(rows,'2026-12-26','20:00').resultSaturday,'2026-12-19');});
test('Horde : samedi midi, vacances et navigation dans les week-ends actifs',()=>{
 const r=rows.map(({match_date,...m})=>({...m,date:match_date,done:m.home_score!=null}));
 assert.deepEqual(hordeWeekends(r),['2026-12-12','2026-12-19','2027-01-09']);
 assert.equal(hordeInitialWeekend(r,'2026-12-19','11:59'),'2026-12-12');
 assert.equal(hordeInitialWeekend(r,'2026-12-19','12:00'),'2026-12-19');
 assert.equal(hordeInitialWeekend(r,'2026-12-26','18:00'),'2026-12-19');
});
