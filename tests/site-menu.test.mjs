import test from 'node:test';import assert from 'node:assert/strict';
import {siteMenu,menuNeighbors} from '../src/lib/siteMenu.js';
const menu=siteMenu({hordeMenu:'La Horde'});
const around=(path,search)=>{const n=menuNeighbors(menu,path,search);return n&&[n.previous?.href??null,n.current.href,n.next?.href??null]};
test('voisins dans l’ordre du menu',()=>{
 assert.deepEqual(around('/organigramme'),['/projet-club','/organigramme','/installations']);
 assert.deepEqual(around('/projet-club'),[null,'/projet-club','/organigramme']);
 assert.deepEqual(around('/contact'),['/labels','/contact',null]);
});
test('sous-pages et vues avec paramètres',()=>{
 assert.equal(around('/la-horde/grand-voyage')[1],'/la-horde/grand-voyage');
 assert.equal(around('/matchs','?mode=resultats&week=2026-12-14')[1],'/matchs?mode=resultats');
 assert.equal(around('/matchs','?mode=calendrier')[1],'/matchs');
 assert.equal(around('/equipes','?vue=classement')[1],'/equipes?vue=classement');
 assert.equal(around('/equipes/abc')[1],'/equipes');
});
test('liens internes ignorés, pages hors sous-menu sans voisins',()=>{
 assert.deepEqual(around('/taniere'),[null,'/taniere',null]);
 assert.equal(around('/rejoindre'),null);assert.equal(around('/'),null);
});
test('le menu réglé dans la Régie donne le même ordre à la bande',()=>{
 const own=siteMenu({configured:true,navigation:[{title:'B',href:'/b',group:'G'},{title:'A',href:'/a',group:'G'}]});
 assert.equal(menuNeighbors(own,'/a').previous.href,'/b');
});
