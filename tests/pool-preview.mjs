import {overview,poolTables} from '../src/lib/poolData.js';
if(process.env.VERCEL_ENV==='preview'){
const base='https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/nationale-3-masculine-2026-2027-32502/poule-190856/';
try{const t=await poolTables(base,'AVIGNON HANDBALL'); console.log('AH VALID',t?.history.length,t?.home.length,JSON.stringify(t?.history.at(-1)),JSON.stringify(t?.form['SUD ACTION MARSEILLE']))}catch(e){console.log('AH TEST',e.message)}
}