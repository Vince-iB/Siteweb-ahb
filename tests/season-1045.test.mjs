import test from 'node:test';
import assert from 'node:assert/strict';
import {calendar,eventLines} from '../src/lib/clubCalendar.js';
import {poolBase,tables,components} from '../src/lib/poolData.js';
import {seasonGames,records,trend} from '../src/lib/teamSeason.js';
const base='https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/test-42/poule-111/';
const m={id:'a',source_url:base+'rencontre-22/',round_name:'Journée 2',team_side:'away',home_name:'A',away_name:'Avignon'};
const dates=new Map([[base,[{journee_numero:2,date_debut:'2026-12-19',date_fin:'2026-12-20'}]]]);
const ev=change=>eventLines({...m,...change},dates,'https://example.org',new Date());
test('Week-end libre puis match confirmé avec le même UID',()=>{
 assert.ok(ev({}).includes('DTEND;VALUE=DATE:20261221'));
 assert.ok(ev({}).includes('TRANSP:TRANSPARENT'));
 const timed=ev({match_date:'2027-01-03',match_time:'16:30:00'});
 assert.equal(timed[1],ev({})[1]);
 assert.ok(timed.includes('DTSTART;TZID=Europe/Paris:20270103T163000'));
 assert.ok(ev({match_status:'Annulé'}).includes('STATUS:CANCELLED'));
 assert.equal(ev({round_name:'Journée 7'}).length,0);
 assert.ok(calendar('É'.repeat(80),timed).split('\r\n').every(l=>Buffer.byteLength(l)<=75));
});
test('Cloisonnement des saisons et des sources',()=>{
 assert.equal(ev({source_url:base.replace('2026-2027','2027-2028')}).length,0);
 assert.equal(poolBase('https://example.org/competitions/saison-2026-2027-22/national/test-42/poule-111/'),'');
 assert.equal(components('<smartfire-component name="competitions---classement" attributes="{&quot;a&quot;:3}">').classement.a,3);
});
test('Domicile et extérieur, doublons et moyenne mobile',()=>{
 const games=Array.from({length:5},(_,i)=>({...m,id:String(i),match_date:'2026-09-0'+(i+1),home_score:20,away_score:21+i}));
 const a=seasonGames([...games,games[0],{...games[1],id:'u',team_side:'unknown'},m]);
 assert.equal(a.length,5);assert.equal(trend(a,'a')[4],23);
 assert.equal(records(a)[0].links[0].d,5);assert.equal(records(a).at(-1).links.length,5);
});
test('Masquer les bilans incomplets et conserver les points officiels',()=>{
 const r=[{id:'a',name:'A',played:1,wins:1,losses:0,draws:0,gf:20,ga:10,points:2},{id:'b',name:'B',played:1,wins:0,losses:1,draws:0,gf:10,ga:20}];
 const g={id:'1',h:'a',a:'b',x:20,y:10,j:1,date:'2026-09-01'};
 assert.equal(tables(r,[],'a'),null);
 const t=tables(r,[g],'a');assert.equal(t.home[0].pts,3);assert.equal(t.history[0].rank,1);
 assert.equal(tables(r,[g],'b').history[0].label,'B 10 – 20 A');assert.equal(r[0].points,2);assert.deepEqual(t.form.B,['D']);
});

test('Le dernier rang fédéral remplace uniquement le dernier rang simulé',()=>{
 const rows=[{id:'a',name:'A',played:2,wins:2,losses:0,draws:0,gf:40,ga:20,rank:2},{id:'b',name:'B',played:2,wins:0,losses:2,draws:0,gf:20,ga:40,rank:1}];
 const games=[1,2].map(j=>({id:String(j),h:'a',a:'b',x:20,y:10,j,date:'2026-09-0'+j}));
 const t=tables(rows,games,'a');
 assert.equal(t.history[0].rank,1);
 assert.equal(t.history[0].official,undefined);
 assert.equal(t.history[1].estimatedRank,1);
 assert.equal(t.history[1].rank,2);
 assert.equal(t.history[1].official,true);
 rows[0].rank=0;
 assert.equal(tables(rows,games,'a').history[1].official,undefined);
});
test('Les écussons suivent le côté de chaque équipe',()=>{
 const a={match_date:'2026-12-01',home_score:21,away_score:20,home_logo:'home',away_logo:'away'};
 const [h,v]=seasonGames([{...a,id:'1',team_side:'home'},{...a,id:'2',team_side:'away'}]);
 assert.deepEqual([h.logo,h.clubLogo,v.logo,v.clubLogo],['away','home','home','away']);
});