import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {activeMember,allowedOrigin,tokenUser} from '../src/lib/refreshAccess.js'
const id='11111111-2222-3333-4444-555555555555',jwt=p=>'Bearer e30.'+Buffer.from(JSON.stringify(p)).toString('base64url')+'.c2ln'
test('seule la Régie peut appeler',()=>{assert.ok(allowedOrigin('https://regie.avignonhandball.fr'));for(const o of ['https://regie.avignonhandball.fr.pirate.fr','null','',null])assert.equal(allowedOrigin(o),'')})
test('jeton absent, mal formé ou sans identifiant refusé sans interroger la base',async()=>{
 for(const a of [null,'','Bearer x','Bearer a.b.c',jwt({}),jwt({sub:'1&active=is.true'})]){assert.equal(tokenUser(a),null);assert.equal(await activeMember(a,'b','k',()=>assert.fail()),false)}
})
test('la base confirme un compte actif, avec le jeton de la personne',async()=>{
 const reply=(ok,rows)=>async(u,o)=>{assert.match(u,new RegExp(`user_id=eq.${id}&active=is.true`));assert.match(o.headers.Authorization,/^Bearer e30/);return {ok,json:async()=>rows}}
 assert.equal(await activeMember(jwt({sub:id}),'b','k',reply(true,[{active:true}])),true)
 assert.equal(await activeMember(jwt({sub:id}),'b','k',reply(true,[])),false);assert.equal(await activeMember(jwt({sub:id}),'b','k',reply(false,[{active:true}])),false)
})
test('toutes les lectures gardées portent l’étiquette oubliée',()=>{assert.match(fs.readFileSync('src/lib/publicCache.ts','utf8'),/tags:\[PUBLIC_TAG\]/);assert.match(fs.readFileSync('src/app/api/rafraichir/route.ts','utf8'),/revalidateTag\(PUBLIC_TAG,\{expire:0\}\)/)})
