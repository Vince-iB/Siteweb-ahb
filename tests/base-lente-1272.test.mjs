import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {createSteady,PAUSE_MS,LAST_MS} from '../src/lib/steadyRead.js';
test('Base lente : visites simultanées, une seule lecture',async()=>{
 const s=createSteady(()=>0);let reads=0;const read=async()=>{reads++;await new Promise(r=>setTimeout(r,5));return 'ok'};
 assert.deepEqual(await Promise.all([1,2,3].map(()=>s.load('a',read))),['ok','ok','ok']);assert.equal(reads,1);
 await s.load('a',read);assert.equal(reads,2);
});
test('Base lente : pause après un échec, puis nouvel essai',async()=>{
 let now=0,reads=0;const s=createSteady(()=>now),bad=async()=>{reads++;throw Error('base')};
 await assert.rejects(s.load('a',bad));await assert.rejects(s.load('a',bad));assert.equal(reads,1);
 assert.equal(await s.load('b',async()=>'autre'),'autre');
 now=PAUSE_MS;assert.equal(await s.load('a',async()=>'revenu'),'revenu');
});
test('Base lente : dernière valeur connue, mais pas au-delà de 24 h',async()=>{
 let now=0;const s=createSteady(()=>now),bad=async()=>{throw Error('base')};
 await assert.rejects(s.serve('a',bad));
 await s.load('a',async()=>'connu');
 assert.equal(await s.serve('a',()=>s.load('a',bad)),'connu');
 now=LAST_MS+1;await assert.rejects(s.serve('a',bad));
});
test('Toutes les lectures gardées passent par cette protection',()=>{assert.match(fs.readFileSync('src/lib/publicCache.ts','utf8'),/steady\.serve\(key/)});
