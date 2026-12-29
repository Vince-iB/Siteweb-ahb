"use client";
import Link from 'next/link';
import {usePathname,useSearchParams} from 'next/navigation';
import {Container} from '@/components/ui/Container';
import {siteMenu} from '@/lib/siteMenu';
import {pageTrail} from '@/lib/pageTrail';
import {safeLink} from '@/lib/sitePresentation';

type Nav={title:string;href:string;group?:string;group_order?:number;sort_order?:number};
/** Page précédente, en cours et suivante, juste au-dessus du pied de page. L'ordre est celui du menu, y compris s'il change dans la Régie. */
export function PageTrail({navigation=[],configured=false,hordeMenu=''}:{navigation?:Nav[];configured?:boolean;hordeMenu?:string}){
 const trail=pageTrail(siteMenu({navigation,configured,hordeMenu}),usePathname(),useSearchParams().toString());
 if(!trail)return null;
 const {previous,current,next}=trail;
 // Le nom du menu n'est rappelé que lorsqu'on en change.
 const side=(n:typeof previous,label:string)=><small>{n&&n.group&&n.group!==current.group?n.group:label}</small>;
 return <nav className="ah-trail" aria-label="Pages voisines"><Container><div className="ah-trail-row">
  {previous?<Link href={safeLink(previous.href)} rel="prev"><i className="fa-solid fa-chevron-left" aria-hidden="true"/><span>{side(previous,'Page précédente')}<b>{previous.title}</b></span></Link>:<span/>}
  <p aria-current="page"><small>{current.group}</small><b>{current.title}</b></p>
  {next?<Link href={safeLink(next.href)} rel="next"><span>{side(next,'Page suivante')}<b>{next.title}</b></span><i className="fa-solid fa-chevron-right" aria-hidden="true"/></Link>:<span/>}
 </div></Container></nav>;
}
