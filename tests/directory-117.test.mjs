import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('partner mosaic divides the list without duplication and links to the full map',()=>{
 const page=read('src/app/partenaires/page.tsx'),directory=read('src/components/site/PartnerDirectory.tsx'),map=read('src/components/site/ClubMap.jsx'),atlas=read('src/components/site/Atlas.jsx'),horde=read('src/components/site/Horde.jsx');
 assert.match(directory,/visible\.slice\(0,8\)\.map\(logo\)/);
 assert.match(directory,/visible\.slice\(8\)/);
 assert.match(map,/vue=carte&secteur=Restauration#carte-partenaires/);
 assert.match(map,/vue=carte#carte-partenaires/);
 assert.match(page,/params\.secteur==="Restauration"/);
 assert.match(horde,/useState\(partners\?initialCategory:''\)/);
 assert.match(atlas,/onPointerDown=\{preview\?undefined/);
});
test('map cannot determine the height of the desktop grid and directory title is consistent',()=>{
 const css=read('src/app/refonte-111.css'),team=read('src/components/site/TeamDirectory.tsx');
 assert.match(css,/\.ah-partners-map-preview\{position:absolute;inset:0/);
 assert.match(css,/\.ah-partners-logo-mosaic\{[^}]*grid-auto-rows:var\(--partner-logo-height\)/);
 assert.match(team,/>LE HANDBALL AUTREMENT</);
 assert.match(team,/value=\{g\}/);
});
