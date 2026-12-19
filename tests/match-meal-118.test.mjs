import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('match sheet includes the restaurant shortcut regardless of result status',()=>{
 const page=read('src/app/matchs/[id]/page.tsx');
 assert.match(page,/<div className="ah-match-meal-wrap"><Link className="ah-match-meal-link" href="\/partenaires\?vue=carte&secteur=Restauration#carte-partenaires"/);
 assert.match(page,/Une petite faim avant ou après le match \?/);
 assert.match(page,/src="\/images\/mascotte-petite-faim.webp" alt=""/);
 assert.ok(existsSync(new URL('../public/images/mascotte-petite-faim.webp',import.meta.url)));
});
