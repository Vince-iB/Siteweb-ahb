import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('Rafraîchir une page ne doit pas l’ancrer sur le bas de page',()=>{
 const css=fs.readFileSync(new URL('../src/app/loading.css',import.meta.url),'utf8');
 assert.match(css,/\.ah-club-loader,\s*\.ah-trail,\s*body footer\s*\{\s*overflow-anchor:\s*none/);
});
test('Rafraîchir : l’accueil repart en haut, les autres pages reviennent à leur place',async()=>{
 const {refreshScript}=await import('../src/lib/refreshPosition.js');
 const run=(pathname,type,saved,from=0)=>{const w={y:from},moves=[];let n=0;new Function('location','performance','sessionStorage','document','scrollTo','addEventListener','innerHeight','requestAnimationFrame','w',`with(w){${refreshScript}}`)({pathname,hash:''},{getEntriesByType:()=>[{type}]},{getItem:()=>JSON.stringify(saved)},{readyState:'complete',querySelector:()=>null,documentElement:{scrollHeight:5000}},o=>{moves.push(o.top);w.y=o.top;},()=>{},800,f=>n++<3&&f(),{get scrollY(){return w.y;}});return moves;};
 assert.deepEqual(run('/','reload',['/',900],330),[0]);assert.deepEqual(run('/le-club','reload',['/le-club',900]),[900]);assert.deepEqual(run('/le-club','reload',['/',900]),[]);assert.deepEqual(run('/le-club','navigate',['/le-club',900]),[]);
});
