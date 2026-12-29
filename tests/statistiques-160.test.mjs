import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {sourceOf,linkKind,placeOf,cleanEvents} from '../src/lib/statsModel.js';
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
test('aucun stockage dans l’appareil, préférences respectées, pages récentes comptées',()=>{
 const code=read('src/lib/stats.ts')+read('src/components/site/StatsTracker.tsx')+read('src/app/api/stats/route.ts');
 assert.doesNotMatch(code,/document\.cookie|localStorage|sessionStorage|x-forwarded-for|x-real-ip/);
 assert.match(code,/doNotTrack/);assert.match(code,/globalPrivacyControl/);assert.match(code,/window\.parent===window/);
 for(const p of ['/taniere','/equipes','/rejoindre','/la-horde/grand-voyage'])assert.equal(metricsPath(p),p);
});
test('les logos de la carte sont comptés, la restauration à part ; un article montre ses partenaires et leur fiche montre l’article',()=>{
 const spot=read('src/components/site/PartnerSpot.jsx');assert.match(spot,/usePartnerSeen\(id,food\?'restauration':''\)/);
 for(const f of ['Atlas','Horde'])assert.match(read(`src/components/site/${f}.jsx`),/<PartnerSpot /);
 assert.equal(read('src/app/actualites/[slug]/page.tsx').split('<ArticlePartners ').length,3,'articles du club et articles de presse');
 assert.match(read('src/app/partenaires/[id]/page.tsx'),/ah-partner-articles/);
});
