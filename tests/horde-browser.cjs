// Runs in CI with local fixtures, without sending any data to external servers.
const {chromium}=require('playwright-core')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')
const script=buildSync({stdin:{contents:`
import React from 'react'
import {createRoot} from 'react-dom/client'
import {Horde} from './src/components/site/Horde'
const row={id:'a',team:'1',category:'M',name:'Equipe A',city:'84000 Avignon',venue:'Gimard',date:'2026-12-19',side:'away',away:true,opponent:'Club B',done:true,score:'30 – 21',outcome:'win',xy:[4.8,43.9],origin:[4.6,43.7],line:[[4.6,43.7],[4.8,43.9]],km:80}
const root=createRoot(document.getElementById('root'))
window.renderMap=(mode)=>root.render(<Horde key={mode} day="2026-12-19" mode={mode} complete={true} rows={[row,{...row,category:'F',id:'b',name:'Equipe B'}]}/>)
window.renderMap('home')
`,loader:'jsx',resolveDir:process.cwd()},bundle:true,write:false,loader:{'.css':'empty'},define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
 const p=await b.newPage({viewport:{width:375,height:812}})
 p.setDefaultTimeout(5000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack)})
 p.on('console',e=>console.log(e.text()))
 await p.route('https://tile.openstreetmap.org/**',r=>r.abort())
 await p.setContent('<style>*{box-sizing:border-box}body{margin:0}</style><div id="root"></div>')
 await p.addStyleTag({path:'src/components/site/horde.css'})
 await p.addScriptTag({content:script})
 const click=s=>p.getByText(s,{exact:true}).first().click()
 const exportPng=async()=>{
 const [file]=await Promise.all([p.waitForEvent('download').catch(async e=>{console.log(await p.locator('body').innerText());throw e}),click('Exporter pour Instagram ↓')])
 const buf=require('node:fs').readFileSync(await file.path())
 assert.equal(buf.readUInt32BE(16),1080);assert.equal(buf.readUInt32BE(20),1350)
 }
 await exportPng()
 await click('Carte du week-end')
 await p.locator('.ah-pin').click()
 await click('Tout afficher')
 await p.locator('select').first().selectOption('F')
 assert.equal(await p.locator('article').count(),1)
 await exportPng()
 await click('Carte de la saison')
 await p.getByText('160 km',{exact:true}).first().waitFor()
 await p.evaluate(()=>window.renderMap('team'))
 await click('Rejouer la saison')
 await click('Voir toute la saison')
 await p.evaluate(()=>window.renderMap('partners'))
 await click('Autour de moi')
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=375),true)
 assert.deepEqual(errors,[])
 console.log('Mobile, carte, filtres, compteur, relecture et 2 PNG validés')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
