import {overview,components} from '../src/lib/poolData.js';
if(process.env.VERCEL_ENV==='preview'){
const base='https://www.ffhandball.fr/competitions/saison-2026-2027-22/national/nationale-3-masculine-2026-2027-32502/poule-190856/';
try{const {rows,days}=await overview(base);console.log('AH TODAY',new Date().toISOString());
const sum=Object.fromEntries(rows.map(r=>[r.id,[0,0,0,0,0]]));
for(let j=1;j<=10;j++){
const html=await (await fetch(base+'journee-'+j+'/',{signal:AbortSignal.timeout(4000)})).text();const games=components(html)['rencontre-list']?.rencontres||[];
console.log("AH ROUND",j,games.length,games[0]?.journeeNumero,games[0]?.equipe1Id,games[0]?.equipe1Score);
for(const g of games){for(const i of [1,2]){let t=sum[g['equipe'+i+'Id']],x=+g['equipe'+i+'Score'],y=+g['equipe'+(3-i)+'Score'];if(t){t[0]+=x;t[1]+=y;t[x>y?2:x===y?3:4]++}}}
}
for(const r of rows)console.log('AH SUM',r.id,sum[r.id].join('/'),[r.gf,r.ga,r.wins,r.draws,r.losses].join('/'));
}catch(e){console.log('AH TEST',e.message)}
}