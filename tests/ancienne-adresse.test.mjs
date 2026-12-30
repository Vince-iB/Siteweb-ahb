import test from 'node:test';import assert from 'node:assert/strict';
import {OLD_HOST,oldAddressRedirects} from '../src/lib/oldAddress.js';
test('aucune redirection tant que le site garde son adresse Vercel',()=>{for(const u of [undefined,'','pas une adresse','http://localhost:3000','https://'+OLD_HOST,'https://essai.vercel.app/'])assert.deepEqual(oldAddressRedirects(u),[]);});
test('une fois l’adresse définitive réglée, l’ancienne y mène sans être retenue',()=>{
 const [r,...rest]=oldAddressRedirects('https://avignonhandball.fr/');assert.equal(rest.length,0);
 assert.equal(r.destination,'https://avignonhandball.fr/:path');assert.equal(r.permanent,false);assert.ok(new RegExp('^'+r.has[0].value+'$').test(OLD_HOST));
});
