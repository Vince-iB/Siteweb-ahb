import {overview,components} from '../src/lib/poolData.js';
if(process.env.VERCEL_ENV==='preview'){
const base='https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/nationale-3-masculine-2026-2027-32502/poule-190856/';
try{const {rows,days}=await overview(base);let bad=[];
for(let j=1;j<=10;j++){
const html=await (await fetch(base+'journee-'+j+'/',{signal:AbortSignal.timeout(4500)})).text();const games=components(html)['rencontre-list']?.rencontres||[];
for(const g of games)if(![g.equipe1Score,g.equipe2Score].every(n=>/^\d+$/.test(n)))bad.push([j,g.equipe1Libelle,g.equipe2Libelle,g.equipe1Score,g.equipe2Score])
}
console.log("AH SCORES",JSON.stringify(bad));
}catch(e){console.log('AH TEST',e.message)}
}