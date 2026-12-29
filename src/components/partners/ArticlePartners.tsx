import {partnerItems,type SiteData} from '@/lib/site';
import {PartnerLogo} from './PartnerLogo';
/** Partenaires mis en avant dans un article : logo, nom et lien vers la fiche. */
export function ArticlePartners({data,ids}:{data:SiteData;ids?:string[]|null}){
 const partners=partnerItems(data).filter(p=>p.id&&ids?.includes(p.id));if(!partners.length)return null;
 return <aside className="ah-article-partners" aria-labelledby="article-partners"><h2 id="article-partners">{partners.length>1?'Partenaires à l’honneur':'Partenaire à l’honneur'}</h2><ul>{partners.map(p=><li key={p.id}><PartnerLogo partner={p}/><p>{p.name}</p></li>)}</ul></aside>;
}
