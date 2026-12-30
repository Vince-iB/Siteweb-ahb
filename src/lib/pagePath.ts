import {getSite} from './site';
import {findMatch,findTeam} from './teamLinks';
import {metricsPath} from './pageMetrics';
/** Page sous son nom de comptage : l'identifiant plutôt que l'adresse lisible, pour qu'un changement de nom ne coupe pas les statistiques. */
export async function countedPath(raw:unknown):Promise<string>{
 if(typeof raw!=='string')return '';
 const path=raw==='/matchs?mode=resultats'?raw:metricsPath(raw);
 if(!path||path!==raw)return '';
 const [,root,item]=path.split('/');
 if(!item)return path;
 const found=root==='equipes'?findTeam((await getSite('core')).teams,item):root==='matchs'?findMatch((await getSite('sport')).matches,item):root==='partenaires'?findTeam((await getSite('partners')).partners,item):root==='activites'?findTeam((await getSite('directory')).activities,item):undefined;
 return found?`/${root}/${found.id}`:path;
}
