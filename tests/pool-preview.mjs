import {overview,poolTables} from '../src/lib/poolData.js';
if(process.env.VERCEL_ENV==='preview'){
const base='https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/nationale-3-masculine-2026-2027-32502/poule-190856/';
try{const {rows,days}=await overview(base);console.log('AH TEST',rows.length,days.length,JSON.stringify(rows[7]),JSON.stringify(days[0]));const t=await poolTables(base,'AVIGNON HANDBALL'); console.log('AH TABLES',t?.history.length,t?.home.length,JSON.stringify(t?.history.at(-1)))}catch(e){console.log('AH TEST',e.message)}
}