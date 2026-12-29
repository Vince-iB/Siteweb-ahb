import {test} from 'node:test';import assert from 'node:assert/strict';
import {pickBand} from '../src/lib/partnerBand.js';
import {placeOf} from '../src/lib/statsModel.js';
let n=7;const random=()=>(n=(n*48271)%2147483647)/2147483647;
const make=(count,extra={})=>Array.from({length:count},(_,i)=>({id:'p'+i,logo_url:'/x.png',team_refs:[],...extra}));
const tally=(partners,team,shares,times)=>{const t={};for(let i=0;i<times;i++)for(const p of pickBand(partners,team,shares,6,random))t[p.id]=(t[p.id]||0)+1;return t};
test('les partenaires de l’équipe passent toujours en premier, les autres complètent',()=>{
 const list=make(20);list[15].team_refs=['n3m'];list[18].team_refs=['n3m'];list[3].team_refs=['u15'];
 for(let i=0;i<200;i++){const got=pickBand(list,'n3m',null,6,random).map(p=>p.id);assert.deepEqual(got.slice(0,2).sort(),['p15','p18']);assert.equal(new Set(got).size,6);}
 assert.ok(tally(list,undefined,null,500).p15<250,'aucune priorité hors de son équipe');
});
test('le tirage est équilibré et respecte la fréquence',()=>{
 const list=make(30),even=Object.values(tally(list,'x',null,10000));
 assert.equal(even.length,30);assert.ok(Math.min(...even)>1800&&Math.max(...even)<2200,even.join());
 const t=tally(list,'x',{p0:2,p1:.5},10000);assert.ok(t.p0>1.6*t.p2&&t.p1<.65*t.p2);
});
test('les moins vus rattrapent les autres',()=>{
 const list=make(12),views=Object.fromEntries(list.map((p,i)=>[p.id,i<6?0:300]));
 for(let day=0;day<60;day++){
  // Même calcul que la fonction SQL ah_site_partner_rotation.
  const mean=Object.values(views).reduce((a,b)=>a+b)/12,shares=Object.fromEntries(list.map(p=>[p.id,Math.min(4,Math.max(.25,(mean+10)/(views[p.id]+10)))]));
  for(const [id,c] of Object.entries(tally(list,'x',shares,20)))views[id]+=c;
 }
 const v=Object.values(views);assert.ok(Math.max(...v)/Math.min(...v)<1.25,v.join());
});
test('part nulle : seulement sur les pages de ses équipes ; sans logo : jamais',()=>{
 const list=make(8);list[0].team_refs=['a'];list[1].logo_url=null;const shares={p0:0};
 assert.equal(tally(list,'b',shares,300).p0,undefined);assert.equal(pickBand(list,'a',shares,6,random)[0].id,'p0');
 assert.equal(tally(list,'a',null,300).p1,undefined);assert.deepEqual(pickBand([], 'a',null),[]);
});
test('les vues de la bande sont rangées par endroit',()=>{assert.equal(placeOf('/equipes/n3f'),'equipe');assert.equal(placeOf('/matchs/x'),'match');});
