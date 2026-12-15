import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('category descriptions have a fixed accessible foreground/background pair',()=>{
 const css=read('src/app/globals.css');
 const component=read('src/components/home/CategoriesGrid.tsx');
 assert.match(component,/className="ah-home-category-description /);
 const rule=css.match(/\.ah-home-page #categories \.ah-home-category-card \.ah-home-category-description\s*\{([^}]+)\}/);
 assert.ok(rule);
 assert.match(rule[1],/color:#fff7e6!important/);
 assert.match(rule[1],/background:#20334c/);
 assert.match(rule[1],/opacity:1/);
 const lum=h=>h.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 assert.ok((lum('fff7e6')+.05)/(lum('20334c')+.05)>=7);
});
