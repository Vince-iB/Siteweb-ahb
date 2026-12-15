import {test} from 'node:test';
import assert from 'node:assert/strict';
import {homePulse,parisDay,activeStages} from '../src/lib/homePulse.js';
const m=(id,match_date,home_score=null,away_score=null,extra={})=>({id,match_date,home_score,away_score,...extra});
test('Paris date around midnight and year rollover',()=>{assert.equal(parisDay(new Date('2026-12-14T23:15:00Z')),'2026-12-15');assert.equal(homePulse([],'2026-12-30').upcomingTo,'2027-01-06');});
test('recent scores include zero, no duplicate, no old or future scores',()=>{const r=m('a','2026-12-13',0,0);const p=homePulse([r,r,m('old','2026-11-30',1,2),m('future','2026-12-18',1,2)],'2026-12-15');assert.deepEqual(p.results.map(x=>x.id),['a']);assert.equal(p.focus,'results');});
test('future list filters postponed, cancelled, pending and remote dates',()=>{const p=homePulse([m('a','2026-12-19'),m('b','2026-12-19',null,null,{match_status:'reporté'}),m('c','2026-12-20',null,null,{match_status:'annulé'}),m('d',null),m('e','2027-01-10'),m('f','2026-12-14')],'2026-12-18');assert.deepEqual(p.upcoming.map(x=>x.id),['a']);assert.equal(p.awaiting,1);assert.equal(p.focus,'upcoming');});
test('weekend focus changes and empty data stays honest',()=>{const rows=[m('r','2026-12-13',20,10),m('n','2026-12-19')];assert.equal(homePulse(rows,'2026-12-15').focus,'results');assert.equal(homePulse(rows,'2026-12-18').focus,'upcoming');assert.equal(homePulse([],'2026-12-18').results.length,0);});
test('only current and upcoming stages with slugs',()=>{assert.deepEqual(activeStages([{slug:'past',starts_on:'2026-12-01',ends_on:'2026-12-02'},{slug:'next',starts_on:'2026-12-20',ends_on:'2026-12-21'},{slug:'ongoing',starts_on:'2026-12-13',ends_on:'2026-12-16'}],'2026-12-15').map(s=>s.slug),['ongoing','next']);});
