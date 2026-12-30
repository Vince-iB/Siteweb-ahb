import test from 'node:test';import assert from 'node:assert/strict';
import {activityScene,sleepsBefore,splitTitle,stageFun,stageTheme,weekDays} from '../src/lib/stageFun.js';
const hiver={title:'Hand & Fun – Vacances d’hiver',starts_on:'2027-02-22',hours:'Du lundi au vendredi, 8h30 – 17h',description:'Le stage revient.\n\nSemaine 1 : du lundi 22 au vendredi 26 février 2027\nSemaine 2 : du lundi 1er au vendredi 5 mars 2027\n\nArrivée entre 8h30 et 9h, départ entre 16h30 et 17h.',programme:'Au programme :\n• JO d’hiver\n• Grand jeu\n• Patinoire\n• Cinéma\n• Paint’handball',equipment:'Un pique-nique chaque jour. Le goûter est offert.',conditions:'Inscriptions bientôt ouvertes.\n90 € la semaine.\nLes entrées à la patinoire et au cinéma sont comprises, et un sac à dos est offert.\nRenseignements : Camille Exemple, 06 00 00 00 00, contact@example.org.'};
test('Fiche de stage : les textes de la Régie deviennent des blocs',()=>{
 const f=stageFun(hiver);
 assert.deepEqual(f.weeks.map(w=>w.days.map(d=>d.letter+d.day).join(' ')),['L22 M23 M24 J25 V26','L1 M2 M3 J4 V5']);
 assert.equal(f.about,'Le stage revient.');assert.deepEqual(f.day,{arrival:'entre 8h30 et 9h',departure:'entre 16h30 et 17h',picnic:true,snack:true});
 assert.deepEqual(f.activities.map(activityScene),['games','quest','ice','cinema','paint']);
 assert.deepEqual(f.price,{amount:'90',unit:'la semaine'});assert.deepEqual(f.perks,['Patinoire comprise','Cinéma compris','Sac à dos offert','Goûter offert']);
 assert.equal(f.terms,'Inscriptions bientôt ouvertes.');assert.equal(f.needs,'');
 assert.equal(f.contact.phone,'06 00 00 00 00');assert.equal(f.contact.email,'contact@example.org');assert.equal(f.contact.name,'Camille Exemple');
});
test('Fiche de stage : un texte non reconnu reste affiché en entier',()=>{
 const f=stageFun({description:'Texte libre.',programme:'Matin : tirs\n• Jonglage',equipment:'Des baskets. Une gourde.',conditions:'La patinoire est comprise le mardi seulement.\nVenir en tenue.'});
 assert.equal(f.about,null);assert.equal(f.programme,'Matin : tirs');assert.equal(activityScene(f.activities[0]),'ball');assert.equal(f.needs,'Des baskets.\nUne gourde.');
 assert.equal(f.terms,'La patinoire est comprise le mardi seulement.\nVenir en tenue.');
 assert.deepEqual(stageFun({conditions:'Le cinéma n’est pas compris.'}).perks,[]);
 assert.equal(stageFun({equipment:'Un pique-nique chaque jour.'}).needs,'Un pique-nique chaque jour.');
});
test('Fiche de stage : saison, titre et compte à rebours',()=>{
 assert.equal(stageTheme(hiver),'winter');assert.equal(stageTheme({title:'Vacances d’été'}),'summer');assert.equal(stageTheme({title:'Vacances de Pâques'}),'spring');
 assert.deepEqual(splitTitle(hiver.title),{name:'Hand & Fun',period:'Vacances d’hiver'});
 assert.equal(sleepsBefore(hiver,'2026-12-30'),54);assert.equal(sleepsBefore(hiver,'2027-02-22'),null);assert.equal(sleepsBefore({...hiver,hours:'Dates à venir'},'2026-12-30'),null);
 assert.equal(weekDays('du 30 août au 3 septembre 2027').length,5);assert.equal(weekDays('en février'),null);
});
