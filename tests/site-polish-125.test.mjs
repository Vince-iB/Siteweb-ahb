import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizePartnerView,partnerViewUrl} from '../src/lib/partnerViewModel.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('Filtres partenaires : catégories publiques, carte et repli pour une catégorie obsolète',()=>{
 const categories=[{id:'commerciaux'},{id:'institutionnels'}];
 assert.equal(normalizePartnerView('commerciaux',categories),'commerciaux');
 assert.equal(normalizePartnerView('carte',categories),'carte');
 assert.equal(normalizePartnerView('ancien',categories),'tous');
 assert.equal(normalizePartnerView(undefined,[]),'tous');
 const url=partnerViewUrl('https://example.test/partenaires?vue=carte&secteur=Restauration#carte-partenaires','commerciaux');
 assert.equal(url.searchParams.get('vue'),'commerciaux');
 assert.equal(url.searchParams.get('secteur'),'Restauration');
 assert.equal(url.hash,'');
 assert.equal(partnerViewUrl(url,'tous').searchParams.has('vue'),false);
});
test('Catégories locales sans changement de route et liens historiques conservés',()=>{
 const directory=read('src/components/site/PartnerDirectory.tsx');
 assert.match(directory,/window\.history\.replaceState/);
 assert.match(directory,/aria-pressed=\{vue===id\}/);
 assert.match(directory,/categoryOf\(p\)\.id===selected\.id/);
 assert.match(directory,/vue==='carte'&&fullMap/);
 assert.match(read('src/components/site/ClubMap.jsx'),/vue=carte&secteur=Restauration#carte-partenaires/);
 assert.match(read('src/components/site/EditorialFilters.tsx'),/url\.searchParams\.set\('categorie',value\)/);
});
test('Carrousel, curseur et survol : modifications limitées aux sélecteurs ciblés',()=>{
 const styles=read('src/app/refonte-111.css'),carousel=read('src/components/home/PartnersSection.tsx');
 assert.match(styles,/button:not\(:disabled\).*cursor:pointer/);
 assert.match(styles,/\.ah-home-page \.ah-home-partners-grid\{padding:3px 0;background:transparent;border:0/);
 assert.match(styles,/\.ah-join-page \.ah-join-icon\{color:#f5cf68/);
 assert.match(carousel,/hovering \|\| focused/);assert.match(carousel,/prefersReducedMotion \? /);
 assert.match(read('src/app/rejoindre/page.tsx'),/ah-join-page/);
 assert.match(read('src/app/un-club-engage/engagement.css'),/\.ah-engage-page\{background:linear-gradient\(116deg,#060e30/);
});
