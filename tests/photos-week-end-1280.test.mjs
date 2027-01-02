import test from 'node:test';
import assert from 'node:assert/strict';
import {trialWeekend,weekendName,weekendOpen,weekStart} from '../src/lib/weekendPhotos.js';
test('Ouvert du samedi 0 h au lundi midi, heure de Paris, hiver comme été',()=>{
 for(const [at,open] of [['2027-01-08T22:59:00Z',false],['2027-01-08T23:01:00Z',true],['2027-01-10T12:00:00Z',true],['2027-01-11T10:59:00Z',true],['2027-01-11T11:00:00Z',false],['2027-07-05T09:59:00Z',true],['2027-07-05T10:00:00Z',false]])assert.equal(weekendOpen(Date.parse(at)),open,at);
});
test('Nom du week-end, y compris à cheval sur deux mois',()=>{
 assert.equal(weekStart('2027-01-10'),'2027-01-04');assert.equal(weekendName('2027-01-09'),'9 et 10 janvier');assert.equal(weekendName('2027-01-30'),'30 et 31 janvier');assert.equal(weekendName('2027-07-31'),'31 juillet et 1er août');
});
test('L’essai montre le prochain week-end qui a des matchs',()=>{
 const m=(id,match_date,more={})=>({id,match_date,team_id:'t',home_name:'A',away_name:'B',...more});
 const r=trialWeekend([m('passe','2026-12-19'),m('b','2027-01-10'),m('a','2027-01-09'),m('x','2027-01-09',{match_status:'Reporté'}),m('loin','2027-01-16')],[{id:'t',name:'U15'}],'2027-01-02');
 assert.deepEqual(r.map(x=>x.id),['a','b']);assert.equal(r[0].team_name,'U15');
});
