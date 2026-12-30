import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cleanPage} from '../src/lib/visualPageModel.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const layout={nativeContent:{photoCredits:[{name:' Studio Test ',comment:'Les U17 France',website:'http://exemple.fr/',facebook_url:'javascript:alert(1)'},{name:' ',comment:'sans nom'}]}};
test('les crédits restent dans les mentions légales, avec des liens web seulement',()=>{
 const credits=cleanPage({layout},'mentions-legales').layout.nativeContent.photoCredits;
 assert.deepEqual(credits,[{name:'Studio Test',comment:'Les U17 France',website:'http://exemple.fr/',facebook_url:'',instagram_url:'',linkedin_url:''}]);
 assert.equal(cleanPage({layout},'contact').layout.nativeContent.photoCredits,undefined);
});
test('le lien du bas de page, sous les mentions légales, mène au bloc',()=>{
 assert.match(read('src/components/layout/Footer.tsx'),/Mentions légales<\/Link><\/li>\s*<li><Link href="\/mentions-legales#credits-photos"/);
 assert.match(read('src/components/site/PhotoCredits.tsx'),/id="credits-photos"/);
});
