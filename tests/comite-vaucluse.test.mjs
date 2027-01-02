import test from 'node:test';
import assert from 'node:assert/strict';
import {generations,lastBorn,ringPhotos,ringScale,seasonOf,selectionContent,selectionReply} from '../src/lib/comite.js';
import {siteMenu,defaultMenu} from '../src/lib/siteMenu.js';
const player=(name,born,side='M')=>({key:name,name,born,side});
test('contenus : l’incomplet est ignoré, une adresse douteuse aussi',()=>{
 const c=selectionContent({selection:[player('A B',1997),{name:'',born:1997},{name:'C'},{...player('D',1998,'F'),photo:'javascript:x'}],comite:{name:' R ',role:'CTF, responsable'},comiteFilles:{name:'S'}});
 assert.deepEqual(c.players.map(p=>[p.name,p.side,p.photo]),[['A B','M',''],['D','F','']]);assert.deepEqual(c.guides,[{name:'R',role:['CTF','responsable'],photo:''},{name:'S',role:[],photo:''}]);assert.deepEqual(selectionContent(null).guides,[]);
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
test('anneau : photos du club tant que la sélection n’en a pas, jamais un logo',()=>{
 const p=(image,title)=>({image,title,anecdote:''}),none=selectionContent(null),r=ringPhotos([p('s','Seniors'),p('l','Le logo du club'),p('j','Les -14 garçons'),p('j','Les -14 garçons')],none);
 assert.deepEqual(r,{photos:[{url:'j',caption:'Les -14 garçons'},{url:'s',caption:'Seniors'}],turn:56});assert.deepEqual(ringPhotos([],none).photos,[]);
});
test('anneau : choix, nombre et vitesse réglés dans la Régie',()=>{
 const shot=(n,o)=>({photo:`https://x.fr/${n}.webp`,...o}),at=a=>selectionContent({selectionPhotos:[shot(1,{born:2005,caption:'Finale'}),shot(2,{ring:false}),...[3,4,5,6].map(n=>shot(n))],selectionAnneau:a});
 assert.deepEqual(ringPhotos([],at({count:3,speed:'rapide'})),{photos:[{url:'https://x.fr/1.webp',caption:'Génération 2005 : Finale'},{url:'https://x.fr/3.webp',caption:''},{url:'https://x.fr/4.webp',caption:''}],turn:36});
 assert.deepEqual([undefined,{count:99},{count:'x',speed:'?'}].map(a=>at(a).ring),[{count:7,turn:56},{count:10,turn:56},{count:7,turn:56}]);
 assert.equal(ringScale(7),1);assert.ok(ringScale(10)<.75);assert.ok(ringScale(3)<=1.15);
});
test('menu : la page est dans « Le Club », même avec un menu réglé dans la Régie',()=>{
 for(const o of [{},{configured:true,navigation:defaultMenu.filter(n=>n.href!=='/comite-vaucluse')}])assert.ok(siteMenu(o).find(i=>i.title==='Le Club').links.some(n=>n.href==='/comite-vaucluse'));
});
test('photos de la sélection : sur leur branche ; sans année, dans l’anneau seulement',()=>{
 const c=selectionContent({selectionPhotos:[{born:'',photo:'https://x.fr/a.webp'},{born:2005,photo:'https://x.fr/b.webp',caption:' Finale '},{born:2005,photo:''}]});
 assert.deepEqual(c.photos,[{born:0,url:'https://x.fr/a.webp',caption:'',ring:true},{born:2005,url:'https://x.fr/b.webp',caption:'Finale',ring:true}]);
 const rows=generations(c,2015).filter(r=>!r.gap);assert.deepEqual(rows.map(r=>[r.born,r.photos.length]),[[2013,0],[2005,1]]);
});
