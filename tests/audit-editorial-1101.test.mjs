import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {publicCategory} from '../src/lib/academyStage.js';import {upcomingMatches,unsettledMatches} from '../src/lib/scheduleModel.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Une seule règle de catégorie, fondée sur l’âge et non sur le groupe de la Régie',()=>{
 const c=(name,group)=>publicCategory({name,group,category:''});
 assert.equal(c('U11 Mixte #1','AH’Kadémie Louveteaux'),'AH’KADÉMIE · Éclaireurs');
 assert.equal(c('U13 Féminine','AH’Kadémie Louveteaux'),'AH’KADÉMIE · Éclaireurs');
 assert.equal(c('U15M ELITE','AH’Kadémie Éclaireurs'),'AH’KADÉMIE · Chasseurs');
 assert.equal(c('U18 Masculins France','AH’Kadémie Éclaireurs'),'AH’KADÉMIE · Chasseurs');
 assert.equal(c('U9 Mixte',''),'AH’KADÉMIE · Louveteaux');
 assert.equal(c('Nationale 3 Féminine Territoriale','Séniors'),'Seniors féminines');
 assert.equal(c('Départementale Masculine','Séniors'),'Seniors masculins');
 assert.equal(c('Loisirs Mixte #1','Séniors'),'Seniors');
});
test('Un match passé sans résultat complet n’est jamais annoncé comme prochain',()=>{
 const m=(id,match_date,home_score=null,away_score=null)=>({id,match_date,home_score,away_score});
 const list=[m('passé','2026-11-29',20,null),m('jour','2026-12-29'),m('futur','2027-01-09'),m('sans date',null),m('joué','2026-12-19',30,20)];
 assert.deepEqual(upcomingMatches(list,'2026-12-29').map(x=>x.id).sort(),['futur','jour','sans date']);
 assert.deepEqual(unsettledMatches(list,'2026-12-29').map(x=>x.id),['passé']);
 assert.match(read('src/app/equipes/[id]/page.tsx'),/RÉSULTATS À CONFIRMER/);
});
test('Aucune promesse de délai de réponse, aucune formule « (s) » ou « (x) » affichée',()=>{
 for(const p of ['src/components/site/OriginalVisualHeroes.tsx','src/app/ahkademie/page.tsx'])assert.doesNotMatch(read(p),/48\s*h/);
 for(const p of ['src/components/site/TrainingList.tsx','src/components/site/WeeklyMatches.tsx','src/components/site/MatchPhotos.tsx'])assert.doesNotMatch(read(p),/(créneau|rencontre|photo)\((s|x)\)/);
});
