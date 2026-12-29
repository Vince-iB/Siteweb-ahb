import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {siteMenu} from '../src/lib/siteMenu.js';import {pageTrail} from '../src/lib/pageTrail.js';import {clubStats} from '../src/lib/clubStats.js';
const menu=siteMenu({hordeMenu:'La Horde'}),read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('bande de bas de page : voisines du menu, dans l’ordre',()=>{
 const t=pageTrail(menu,'/organigramme');
 assert.deepEqual([t.previous.href,t.current.href,t.next.href],['/projet-club','/organigramme','/installations']);
 assert.equal(pageTrail(menu,'/projet-club').previous,null);
 assert.equal(pageTrail(menu,'/labels').next.group,'La Meute');
 assert.equal(pageTrail(menu,'/matchs','mode=resultats').current.href,'/matchs?mode=resultats');
 assert.equal(pageTrail(menu,'/matchs','week=2027-01-04').current.href,'/matchs');
 assert.equal(pageTrail(menu,'/rejoindre').next,null);
 for(const p of ['/','/equipes/n3m','/actualites/un-article','/mentions-legales'])assert.equal(pageTrail(menu,p),null,p);
});
test('bande de bas de page : elle suit l’ordre réglé dans la Régie',()=>{
 const own=siteMenu({configured:true,navigation:[{title:'Organigramme',href:'/organigramme',group:'Le club'},{title:'Projet club',href:'/projet-club',group:'Le club'}]});
 assert.equal(pageTrail(own,'/organigramme').next.href,'/projet-club');
 assert.match(read('src/app/layout.tsx'),/<PageTrail navigation=\{data\.navigation\}/);
});
test('statistiques du club : matchs joués seulement, place officielle de l’équipe',()=>{
 const m=(id,h,a,side='home',status=null)=>({id,team_id:'t',match_date:'2026-10-0'+id,home_score:h,away_score:a,team_side:side,match_status:status,pool_id:'7'});
 const out=clubStats({teams:[{id:'t',name:'N3F'},{id:'vide',name:'X'}],matches:[m('1',30,20),m('2',30,20,'away'),m('3',25,25),m('4',20,0,'home','Forfait'),m('5',null,null)],standings:[{team_id:'t',pool_id:'7',season:'2026-2027',rows:[{rank:1},{rank:2,own:true}]}]},'2026-12-29');
 assert.equal(out.rows.length,1);
 assert.deepEqual(out.total,{played:3,wins:1,draws:1,losses:1,goalsFor:75,goalsAgainst:75});
 assert.deepEqual([out.rows[0].rank,out.rows[0].outOf,out.season],[2,2,'2026-2027']);
});
