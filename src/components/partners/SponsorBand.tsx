import {getPartnerShares,getSite,partnerItems} from '@/lib/site';
import {pickBand} from '@/lib/partnerBand';
import {PartnerLogo} from './PartnerLogo';
import './sponsor-band.css';
/** Bas des pages d'équipe et de match. Nouveau tirage à chaque affichage. */
export async function SponsorBand({teamId}:{teamId?:string}){
 const [data,shares]=await Promise.all([getSite('partners'),getPartnerShares()]);
 const picked=pickBand(data.partners,teamId,shares);if(!picked.length)return null;
 const items=new Map(partnerItems({...data,partners:picked}).map(p=>[p.id,p]));
 return <aside className="ah-sponsor-band" aria-labelledby="sponsor-band-title"><h2 id="sponsor-band-title">Ils soutiennent le club</h2><ul>{picked.map(({id})=>{const p=items.get(id);return p&&<li key={id}><PartnerLogo partner={p}/></li>})}</ul></aside>;
}
