import Link from 'next/link';
import {Container} from '@/components/ui/Container';
/** La Horde sur l'accueil : le texte devant, la tête du loup derrière, plus grande que la bande et coupée en haut et en bas. */
export function HomeHorde({title,subtitle}:{title:string;subtitle:string}){
 return <section className="ah-home-horde"><Link href="/supporters">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/images/horde/loup.webp" alt="" width={640} height={520} loading="lazy"/>
  <Container><h2>{title}</h2><p>{subtitle}</p><span>Rejoindre les supporters <i className="fa-solid fa-arrow-right" aria-hidden="true"/></span></Container>
 </Link></section>;
}
