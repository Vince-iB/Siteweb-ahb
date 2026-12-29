import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultMenu,siteMenu,footerMenu,menuNeighbors} from '../src/lib/siteMenu.js';
const options={hordeMenu:'La Horde'};
const groups=siteMenu(options);
const item=title=>groups.find(i=>i.title===title);
test('cinq menus et un CTA distinct, toutes les URL historiques sont conservées sauf contact déplacé',()=>{
 assert.deepEqual(groups.map(i=>i.title),['Le Club','La Meute','Le Clan','Matchs et Résultats','Actualités','Nous rejoindre']);
 const urls=groups.flatMap(i=>i.links.map(n=>n.href));
 for(const n of defaultMenu)if(n.href!=='/contact')assert.ok(urls.includes(n.href),n.href);
 assert.equal(new Set(urls).size,urls.length);
 assert.ok(!urls.includes('/contact'));
 assert.equal(item('Nous rejoindre').group,false);
});
test('Clan : trois familles ordonnées, Meute : quatre familles et annuaire accessible',()=>{
 assert.deepEqual(item('Le Clan').sections.map(s=>s.title),['La Horde','La Tanière','Nos partenaires']);
 assert.deepEqual(item('La Meute').sections.map(s=>s.title),['AH’Kadémie','Seniors','Le handball autrement','Entraînement et perfectionnement']);
 assert.equal(item('La Meute').primaryHref,'/equipes');
 assert.ok(item('La Meute').sections[0].links.some(n=>n.href==='/ahkademie#chasseurs'));
 assert.ok(item('Matchs et Résultats').links.some(n=>n.href==='/equipes?vue=classement'));
});
test('CMS : libellés, liens nouveaux et règles de visibilité conservés',()=>{
 const menu=siteMenu({configured:true,navigation:[{title:'Notre académie',href:'/ahkademie',group:'Équipes & activités'},{title:'Une nouvelle rubrique',href:'/nouvelle',group:'Partenaires'}]});
 assert.ok(menu.find(i=>i.title==='La Meute').links.some(n=>n.title==='Notre académie'));
 assert.ok(menu.find(i=>i.title==='Le Clan').links.some(n=>n.href==='/nouvelle'));
 assert.ok(!menu.flatMap(i=>i.links).some(n=>n.href==='/seniors'||n.href==='/supporters'));
 assert.ok(!siteMenu().flatMap(i=>i.links).some(n=>n.href==='/supporters'));
});
test('fallback historique et pied de page cohérent',()=>{
 const menu=siteMenu({navigation:[{title:'Le projet',href:'/projet-club'}],...options});
 assert.ok(menu.flatMap(i=>i.links).some(n=>n.href==='/entrainements'));
 const footer=footerMenu(options);
 assert.deepEqual(footer.map(i=>i.title),groups.filter(i=>i.group).map(i=>i.title));
 assert.ok(footer.find(i=>i.title==='Le Clan').links.some(n=>n.href==='/taniere'&&n.title==='La Tanière'));
});
test('navigation voisine : distinguer résultats, annuaire et classements, ignorer ancres',()=>{
 assert.equal(menuNeighbors(groups,'/equipes','vue=classement').group,'Matchs et Résultats');
 assert.equal(menuNeighbors(groups,'/equipes').group,'La Meute');
 assert.equal(menuNeighbors(groups,'/matchs','mode=resultats').current.href,'/matchs?mode=resultats');
 assert.equal(menuNeighbors(groups,'/taniere').next.href,'/partenaires');
 assert.equal(menuNeighbors(groups,'/contact'),null);
});

test('retours de Vince : variantes de titres, gardien, trois liens de matchs et écho du clan',()=>{
 const meute=item('La Meute').sections;
 assert.equal(meute[0].links[0].title,'AH’KADÉMIE');
 assert.equal(meute[1].links[0].title,'Les seniors');
 assert.deepEqual(meute[2].links.map(n=>n.title),['Les loisirs','Le Beach Handball','Spécifique Gardien']);
 assert.equal(meute[2].links[2].href,'/activites/specifique-gardien');
 assert.deepEqual(meute[3].links.map(n=>n.title),['Les entraînements','Nos stages']);
 assert.equal(item('Matchs et Résultats').subtitle,undefined);
 assert.deepEqual(item('Matchs et Résultats').links.map(n=>n.title),['Calendrier','Résultats','Classements & stats']);
 assert.equal(item('Actualités').subtitle,'L’écho du Clan');
});
