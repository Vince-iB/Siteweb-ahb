// Une photo proposée par le public est confiée à la Régie, qui la garde en privé jusqu'à la validation du club.
const REGIE=(process.env.REGIE_URL||'https://regie.avignonhandball.fr').replace(/\/+$/,'');
export async function sendDeposit(kind:'taniere'|'match',id:string,data:Uint8Array<ArrayBuffer>){
 const r=await fetch(`${REGIE}/api/order-media?action=deposit&kind=${kind}&id=${id}`,{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:data,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000)});
 if(!r.ok||(await r.json().catch(()=>null))?.ok!==true)throw Error('Dépôt refusé');
}
