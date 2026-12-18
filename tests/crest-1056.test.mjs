import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('Classement : chaque club bénéficie du même secours que les rencontres',()=>{
 const standings=read('src/components/site/FederalSport.tsx');
 assert.match(standings,/<Crest url=\{r\.logo_url\} name=\{r\.team_name\} compact decorative\/>/);
 assert.doesNotMatch(standings,/<img src=\{r\.logo_url\}/);
 assert.match(read('src/components/site/MatchList.tsx'),/<Crest url=\{m\.home_logo\}/);
 assert.match(read('src/components/site/MatchList.tsx'),/<Crest url=\{m\.away_logo\}/);
});
test('Crest : liens valides, noms de fichier rejetés, image cassée et taille fixe',()=>{
 const crest=read('src/components/site/Crest.tsx');
 const validate=Function('url','return '+crest.match(/const valid=([^;]+);/)[1]);
 for(const x of [undefined,null,'','2018-06-26-d30559b1-7772-4cdd-8dcf-5ed0124a7fea.png','//example.org/logo.png','javascript:alert(1)'])assert.equal(validate(x),false);
 for(const x of ['https://example.org/logo.png','/images/logo.png'])assert.equal(validate(x),true);
 assert.match(crest,/valid&&!failed\?url:'\/images\/club-generique\.svg'/);
 assert.match(crest,/onError=\{\(\)=>setFailed\(true\)\}/);
 assert.match(crest,/h-7 w-7 shrink-0 object-contain/);
 assert.match(crest,/key=\{url\|\|''\}/);
 assert.match(read('public/images/club-generique.svg'),/viewBox="0 0 96 96"/);
 assert.doesNotMatch(read('public/images/club-generique.svg'),/<rect\b/);
});
test('Accueil : le logo connu ou de secours s’affiche sans inventer le côté',()=>{
 const home=read('src/components/home/HomePulse.tsx');
 assert.match(home,/known&&<span className="ah-weekend-crest"><Crest url=\{ownLogo\}/);
 assert.match(home,/known&&<span className="ah-weekend-crest"><Crest url=\{logo\}/);
});
