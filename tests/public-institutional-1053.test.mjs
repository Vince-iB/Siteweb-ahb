import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('No public Instagram export; keep public maps and recaps',()=>{
 const s=read('src/components/site/Horde.jsx');
 assert.doesNotMatch(s,/Exporter pour Instagram|hordePoster|Image PNG prête|Export indisponible/);
 assert.equal(fs.existsSync(new URL('../src/components/site/hordePoster.js',import.meta.url)),false);
 for(const x of ['Bilan du week-end','Carte du week-end','Carte de la saison','<Recap','<Atlas','<Directory'])assert.ok(s.includes(x),x);
});
test('Public calendar subscription has no misleading preview warning',()=>{
 const s=read('src/components/site/TeamCalendar.jsx');
 assert.doesNotMatch(s,/Version de test|Vercel|\.vercel\.app/);
 for(const x of ['M’abonner','Copier le lien','Télécharger une fois (.ics)','webcal:'])assert.ok(s.includes(x),x);
});
test('Public wording avoids internal synchronization and data entry jargon',()=>{
 for(const p of ['src/components/home/HomePulse.tsx','src/app/equipes/[id]/page.tsx','src/components/site/FederalSport.tsx','src/components/site/TravelMap.jsx','src/components/site/StageContent.tsx'])assert.doesNotMatch(read(p),/au fil des synchronisations|compétitions synchronisées|pas encore synchronisé|GPS à renseigner|renseignées|Établissements renseignés/);
 assert.match(read('src/components/home/HomePulse.tsx'),/Tous les résultats/);
 assert.match(read('src/components/site/FederalSport.tsx'),/FFHandball/);
});
