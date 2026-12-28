import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8')
test('lien partagé : non référencé, retour à la frise si la photo est retirée',()=>{
 const page=read('app/taniere/photo/[id]/page.tsx')
 assert.match(page,/robots:\{index:false,follow:true\}/);assert.match(page,/if\(!p\)redirect\('\/taniere'\)/)
})
test('aperçu : uniquement une photo publiée du serveur du club, gardée peu de temps',()=>{
 const route=read('app/taniere/photo/[id]/apercu/route.ts')
 assert.match(route,/getTaniere\(\)/);assert.match(route,/startsWith\('https:\/\/regie-assets\.avignonhandball\.fr\/files\/'\)/);assert.match(route,/max-age=300, s-maxage=300/)
})
