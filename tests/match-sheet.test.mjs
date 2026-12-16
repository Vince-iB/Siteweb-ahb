import test from 'node:test';
import assert from 'node:assert/strict';
import {sheetEligible,publishedSheet} from '../src/lib/matchSheet.js';
const now = new Date('2026-12-16T19:00Z');
const m = {match_date:'2026-12-16',match_time:'19:00',home_score:0,away_score:21};
const url = 'https://fdm.fdme.ffhandball.fr/W/A/G/Y/WAGYXAJ.pdf';
test('Score complet, heure de Paris et statut',()=>{
  assert.equal(sheetEligible(m,now),true);
  for (const change of [{match_date:'2026-12-17'},{match_time:'20:01'}, {home_score:null},
      {away_score:null},{match_status:'Reporté'},{match_status:'Annulé'},{match_status:'En cours'}])
    assert.equal(sheetEligible({...m,...change},now),false);
});
test('PDF disponible, serveur avec ou sans prise en charge de Range',async()=>{
  for (const status of [200,206])
    assert.equal(await publishedSheet(url,async()=>new Response('%PDF-1.6',{status})),url);
});
test('Aucun lien pour une erreur, une page HTML ou une réponse tronquée',async()=>{
  for (const [status,body] of [[404,'%PDF-'],[500,'error'],[200,'<html>'],[200,'%PD']])
    assert.equal(await publishedSheet(url,async()=>new Response(body,{status})),undefined);
  assert.equal(await publishedSheet(url,async()=>{throw Error('timeout')}),undefined);
  assert.equal(await publishedSheet(undefined),undefined);
});
