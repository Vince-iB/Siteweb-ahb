// Qui peut demander au site de relire ses données : un compte actif de la Régie, depuis la Régie.
const ORIGINS=['https://regie.avignonhandball.fr','https://regie-avignon-handball.vercel.app'];
export const allowedOrigin=origin=>ORIGINS.includes(origin||'')?origin:'';
/** Identifiant annoncé par le jeton. Il n'est pas une preuve : la base contrôle ensuite la signature. */
export function tokenUser(authorization){
 const token=/^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(authorization||'')?.[1];if(!token||token.length>4096)return null;
 try{const {sub}=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString());return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(sub||'')?{token,id:sub}:null;}catch{return null;}
}
export async function activeMember(authorization,base,key,send=fetch){
 const user=tokenUser(authorization);if(!user)return false;
 const r=await send(`${base}/rest/v1/ah_user_profiles?user_id=eq.${user.id}&active=is.true&select=active`,{headers:{apikey:key,Authorization:`Bearer ${user.token}`},cache:'no-store',signal:AbortSignal.timeout(5000)});
 if(!r.ok)return false;const rows=await r.json();return Array.isArray(rows)&&rows.length===1&&rows[0].active===true;
}
