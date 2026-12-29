import type {Partner} from '@/data/types';
import {PartnerLogo} from './PartnerLogo';
export function InstitutionalPartners({partners,titled=true}:{partners:Partner[];titled?:boolean}){
 if(!partners.length)return null;
 return <section className="ah-institutional-band" aria-label="Partenaires institutionnels">
  {titled&&<h2 className="ah-institutional-title">Nos partenaires institutionnels</h2>}
  <div className="ah-institutional-logos">{partners.map(p=><PartnerLogo key={p.id||p.name} partner={p}/>)}</div>
 </section>;
}
