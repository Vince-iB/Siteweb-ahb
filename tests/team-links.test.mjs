import {test} from 'node:test';
import assert from 'node:assert/strict';
import {teamSlug,withTeamSlugs,findTeam,teamHref,withMatchSlugs,findMatch,partnerHref,activityHref,queryString} from '../src/lib/teamLinks.js';
import {matchReturn} from '../src/lib/navigationContext.js';
const id='7b81a8e6-0000-4000-8000-000000000000';
const teams=withTeamSlugs([{id,name:'N3F'},{id:'aaaa1111-0000',name:'U13 MIXTE #1'},{id:'bbbb2222-0000',name:'U13 MIXTE #2'},{id:'cccc3333-0000',name:'U15F Élite'}]);
test('adresses courtes tirées du nom court',()=>assert.deepEqual(teams.map(teamHref),['/equipes/n3f','/equipes/u13-mixte-1','/equipes/u13-mixte-2','/equipes/u15f-elite']));
test('anciens liens et autres écritures mènent à la bonne équipe',()=>{for(const k of [id,id.toUpperCase(),'n3f','N3F'])assert.equal(findTeam(teams,k)?.id,id);assert.equal(findTeam(teams,'inconnue'),undefined);assert.equal(findTeam(teams,''),undefined);assert.equal(findTeam(teams,'%'),undefined);});
test('deux équipes de même nom gardent chacune leur adresse',()=>{const twins=withTeamSlugs([{id:'aaaa1111',name:'U11'},{id:'bbbb2222',name:'U11'},{id:'cccc3333',name:'#'}]);assert.deepEqual(twins.map(t=>t.slug),['u11-aaaa','u11-bbbb','cccc3333']);for(const t of twins)assert.equal(findTeam(twins,t.slug),t);assert.equal(findTeam(twins,'u11')?.id,'aaaa1111');assert.equal(teamSlug(' É '),'e');});
test('retour d’un match vers l’adresse courte, même depuis un ancien lien',()=>{for(const k of [id,'n3f'])assert.equal(matchReturn('/equipes/'+k+'?onglet=resultats',id,true,'N3F','n3f').href,'/equipes/n3f?onglet=resultats');});
test('match : équipe, adversaire et repère stable',()=>{
 const list=withMatchSlugs([{id:'33af77a2-434b',team_id:id,team_side:'home',home_name:'AVIGNON',away_name:'PLAN DE CUQUES'},{id:'33af77b9-0000',team_id:id,team_side:'away',home_name:'GAP',away_name:'AVIGNON'},{id:'aa11bb22-0000',team_id:'?',team_side:'unknown',home_name:'AVIGNON',away_name:'MAZAN'}],teams);
 assert.deepEqual(list.map(m=>m.slug),['n3f-plan-de-cuques-33af77','n3f-gap-33af77','avignon-mazan-aa11bb']);
 for(const m of list)for(const k of [m.id,m.slug,m.slug.toUpperCase()])assert.equal(findMatch(list,k),m);
 assert.equal(findMatch(list,'ancien-nom-aa11bb'),list[2]);assert.equal(findMatch(list,'inconnu'),undefined);assert.equal(findMatch(list,''),undefined);
});
test('partenaires, activités et paramètres conservés',()=>{assert.equal(partnerHref(withTeamSlugs([{id:'x1',name:"Société d'Avocats A & B"}])[0]),'/partenaires/societe-d-avocats-a-b');assert.equal(activityHref({id:'x',slug:'babyhand'}),'/activites/babyhand');assert.equal(queryString({retour:'/equipes/n3f?onglet=stats',vide:undefined}),'?retour=%2Fequipes%2Fn3f%3Fonglet%3Dstats');assert.equal(queryString({}),'');});
