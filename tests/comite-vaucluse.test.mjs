import test from 'node:test';
import assert from 'node:assert/strict';
import {generations,lastBorn,ringPhotos,seasonOf,selectionContent,selectionReply} from '../src/lib/comite.js';
import {siteMenu,defaultMenu} from '../src/lib/siteMenu.js';
const player=(name,born,side='M')=>({key:name,name,born,side});
test('contenus : l’incomplet est ignoré, une adresse douteuse aussi',()=>{
 const c=selectionContent({selection:[player('A B',1997),{name:'',born:1997},{name:'C'},{...player('D',1998,'F'),photo:'javascript:x'}],comite:{name:' R '}});
 assert.deepEqual(c.players.map(p=>[p.name,p.side,p.photo]),[['A B','M',''],['D','F','']]);assert.equal(c.guide.name,'R');assert.equal(selectionContent(null).guide,null);
});
test('arbre : les dernières en haut, trous réunis, une génération en cours dès qu’elle a un nom',()=>{
 const rows=generations(selectionContent({selection:[player('A',1997),player('B',1997,'F'),player('C',1982)],selectionFaits:[{born:2009,text:'5es'}]}),2015);
 assert.deepEqual(rows.map(r=>r.gap?`${r.gap.from}-${r.gap.to}`:r.born),[2013,'2010-2012',2009,'1998-2008',1997,'1983-1996',1982]);
 const g=rows.find(r=>r.born===1997);assert.deepEqual([g.girls.length,g.boys.length,g.season],[1,1,'2010-2011']);
 assert.equal(g.year,2011);assert.deepEqual(generations(selectionContent({selection:[player('A',2014),player('B',2012)]}),2015).slice(0,3).map(r=>[r.born,r.year,r.now]),[[2014,2028,true],[2013,2027,true],[2012,2026,false]]);
 assert.deepEqual(generations(selectionContent(null),2015).at(-1).gap,{from:1982,to:2012});
 assert.equal(seasonOf(2009),'2022-2023');assert.equal(lastBorn(2025,11),2014);assert.equal(lastBorn(2026,6),2014);
});
test('formulaire : message lisible dans la Régie, erreurs claires',()=>{
 const v={name:' Léa Roux ',side:'F',born:'1998',more:'Finale',author:''};
 assert.deepEqual(selectionReply(v,2015),{topic:'selection-vaucluse',body:'Léa Roux, fille, génération 1998.\nFinale',author:''});
 for(const bad of [{name:''},{side:''},{born:''},{born:'2020'},{more:'x'.repeat(601)}])assert.throws(()=>selectionReply({...v,...bad},2015));
});
test('bandeau : les jeunes d’abord, jamais un logo',()=>{
 const p=(image,title)=>({image,title,anecdote:''}),r=ringPhotos([p('s','Seniors'),p('l','Le logo du club'),p('j','Les -14 garçons')],4);
 assert.equal(r[0],'j');assert.equal(r.length,4);assert.ok(!r.includes('l'));assert.deepEqual(ringPhotos([],4),[]);
});
test('menu : la page est dans « Le Club », même avec un menu réglé dans la Régie',()=>{
 for(const o of [{},{configured:true,navigation:defaultMenu.filter(n=>n.href!=='/comite-vaucluse')}])assert.ok(siteMenu(o).find(i=>i.title==='Le Club').links.some(n=>n.href==='/comite-vaucluse'));
});
test('photos de la sélection : sur leur branche, et d’abord dans le bandeau ; sans année, le bandeau seulement',()=>{
 const c=selectionContent({selectionPhotos:[{born:'',photo:'https://x.fr/a.webp'},{born:2005,photo:'https://x.fr/b.webp',caption:' Finale '},{born:2005,photo:''}]});
 assert.deepEqual(c.photos,[{born:0,url:'https://x.fr/a.webp',caption:''},{born:2005,url:'https://x.fr/b.webp',caption:'Finale'}]);
 const rows=generations(c,2015).filter(r=>!r.gap);assert.deepEqual(rows.map(r=>[r.born,r.photos.length]),[[2013,0],[2005,1]]);
 assert.deepEqual(ringPhotos([{image:'j',title:'Les -14',anecdote:''}],3,c.photos),['https://x.fr/a.webp','https://x.fr/b.webp','j']);
});
