export function metricsPath(path,mode=''){
 if(typeof path!=='string'||path.length>200)return '';
 if(path==='/home2')return '/';
 const p=path.replace(/\/$/,'')||'/';
 if(p==='/matchs'&&mode==='resultats')return '/matchs?mode=resultats';
 return p==='/'||/^\/[a-z0-9][a-z0-9-]{0,99}(?:\/[a-z0-9][a-z0-9-]{0,99})?$/.test(p)&&!/^\/(?:api|admin|studio|_next|home2)(?:\/|$)/.test(p)?p:'';
}
/** Appareil retiré des statistiques à la demande de son utilisateur. */
export const EXCLUDED='ah-non-compte';
/** Navigateur piloté par un programme (nos essais, robots) ou appareil retiré. */
export function notCounted(){if(navigator.webdriver)return true;try{return localStorage.getItem(EXCLUDED)==='1'}catch{return false}}
export const botAgent=ua=>!ua||/bot\b|crawler|spider|slurp|headless|preview|lighthouse|curl|wget|facebookexternalhit|monitoring|uptime/i.test(ua);
