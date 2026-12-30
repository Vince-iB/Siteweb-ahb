import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {sourceOf,linkKind,placeOf,cleanEvents,visitorOf} from '../src/lib/statsModel.js';
import {metricsPath} from '../src/lib/pageMetrics.js';
const host='avignonhandball.fr',read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('la provenance est réduite à une famille, jamais une adresse',()=>{
 for(const [from,to] of [['','direct'],['https://www.google.fr/search?q=nom','google'],['https://google.com/','google'],['https://l.facebook.com/l.php?u=x','facebook'],['https://l.instagram.com/','instagram'],['https://www.bing.com/','moteur'],['https://www.ffhandball.fr/a','ffhandball'],['https://t.co/x','reseau'],['https://googlefake.example/','autre-site'],['https://notfacebook.com/','autre-site'],['android-app://com.x','autre-site'],['https://avignonhandball.fr/matchs','']])assert.equal(sourceOf(from,host),to,from);
});
test('les liens sortants sont rangés par famille',()=>{
 for(const [href,to] of [['/partenaires/a',''],['https://avignonhandball.fr/x',''],['/stages-performance/ete/agenda','agenda'],['tel:0490','telephone'],['mailto:a@b.fr','email'],['https://www.instagram.com/x','instagram'],['https://wa.me/?text=a','whatsapp'],['https://www.billetweb.fr/x','billetweb'],['https://www.google.com/maps/dir/?a','itineraire'],['https://www.waze.com/ul','itineraire'],['https://www.openstreetmap.org/copyright',''],['https://boulangerie.fr/','autre'],['javascript:void 0','']])assert.equal(linkKind(href,host),to,href);
});
test('les lots sont nettoyés avant l’envoi à la base',()=>{
 assert.deepEqual(cleanEvents([{k:'partner',i:'a-1',e:'view',p:'accueil',nom:'x'},{k:'visit',i:'a@b.fr',e:'entry'},null,5,{k:'form'}]),[{k:'partner',i:'a-1',e:'view',p:'accueil'}]);
 assert.deepEqual(cleanEvents({}),[]);assert.equal(cleanEvents(Array(200).fill({k:'a',i:'b',e:'c'})).length,80);
 assert.equal(placeOf('/'),'accueil');assert.equal(placeOf('/partenaires',''),'carte');assert.equal(placeOf('/partenaires','restauration'),'restauration');assert.equal(placeOf('/partenaires',null),'partenaires');assert.equal(placeOf('/partenaires/a'),'fiche');
});
test('un appareil est compté une fois par jour, sans identifiant, et repart de zéro après 13 mois',()=>{
 const day='2026-12-30';
 assert.deepEqual(visitorOf(null,day),{gap:'nouveau',note:day+'/'+day});
 assert.deepEqual(visitorOf(day+'/'+day,day),{gap:'',note:day+'/'+day});
 assert.deepEqual(visitorOf('2026-12-01/2026-12-20',day),{gap:'10',note:'2026-12-01/'+day});
 assert.equal(visitorOf('2026-03-01/2026-03-28','2026-03-30').gap,'2','changement d’heure');
 for(const bad of ['2025-11-01/2026-12-29','abc','2027-01-02/2027-01-02','2026-12-20/2026-12-01','2026-99-99/2026-99-99'])assert.equal(visitorOf(bad,day).gap,'nouveau',bad);
});
test('dans l’appareil, seulement les dates de visite ; préférences respectées, pages récentes comptées',()=>{
 const code=read('src/lib/stats.ts')+read('src/components/site/StatsTracker.tsx')+read('src/app/api/stats/route.ts');
 assert.doesNotMatch(code,/document\.cookie|sessionStorage|randomUUID|x-forwarded-for|x-real-ip/);
 assert.deepEqual([...new Set(code.match(/localStorage\.\w+\('[^']+'/g))],["localStorage.getItem('ah-visite'","localStorage.setItem('ah-visite'"]);
 assert.match(code,/doNotTrack/);assert.match(code,/globalPrivacyControl/);assert.match(code,/window\.parent===window/);
 for(const p of ['/taniere','/equipes','/rejoindre','/la-horde/grand-voyage'])assert.equal(metricsPath(p),p);
});
test('les logos de la carte sont comptés, la restauration à part ; un article montre ses partenaires et leur fiche montre l’article',()=>{
 const spot=read('src/components/site/PartnerSpot.jsx');assert.match(spot,/usePartnerSeen\(id,food\?'restauration':''\)/);
 for(const f of ['Atlas','Horde'])assert.match(read(`src/components/site/${f}.jsx`),/<PartnerSpot /);
 assert.equal(read('src/app/actualites/[slug]/page.tsx').split('<ArticlePartners ').length,3,'articles du club et articles de presse');
 assert.match(read('src/app/partenaires/[id]/page.tsx'),/ah-partner-articles/);
});
