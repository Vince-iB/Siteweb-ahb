import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {lightImages,vignette} from '../src/lib/vignettes.js'
const B='https://abc.supabase.co',P=B+'/storage/v1/object/public/'
test('seules les images du club sont remplacées, la réponse reste un JSON valide',()=>{
 const d={a:P+'club-logos/12-ab/178.png',b:P+'partner-logos/x/1.svg',c:P+'project-fonts/x/f.woff2',d:'https://ailleurs.fr/storage/v1/object/public/club-logos/1.png',e:`<img src="${P}ah-site-public/shared/z.jpg">`,f:P+'staff-photos/x/1.png?v=2',g:P+'partner-logos/x/variants/2.jpeg'}
 const r=JSON.parse(lightImages(JSON.stringify(d),B+'/'))
 assert.deepEqual(r,{...d,a:'/vignettes/club-logos/12-ab/178.png',e:'<img src="/vignettes/ah-site-public/shared/z.jpg">',g:'/vignettes/partner-logos/x/variants/2.jpeg'})
})
test('la route refuse tout autre chemin',()=>{
 assert.equal(vignette('club-logos/a/1.png').width,256)
 for(const p of ['ah-taniere/approved/a.jpg','club-logos/../ah-taniere/a.jpg','club-logos/a.svg','club-logos/a.png/..','x/club-logos/a.png','club-logos/%2e%2e/a.png',''])assert.equal(vignette(p),null,p)
})
test('accueil : photo prioritaire, une seule image chargée par écran, stages en mémoire',()=>{
 const h=fs.readFileSync('src/components/home/Hero.tsx','utf8');assert.match(h,/fetchPriority=\{index===0\?'high'/);assert.match(h,/<source media="\(max-width: 639px\)"/)
 assert.ok(fs.statSync('public/images/pont-avignon-mobile.webp').size<60000)
 assert.match(fs.readFileSync('src/app/page.tsx','utf8'),/getHomeStages\(\)/);assert.doesNotMatch(fs.readFileSync('src/app/stages-performance/page.tsx','utf8'),/getHomeStages/)
})
