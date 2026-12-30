import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {photoSet} from '@/lib/teamAlbums';
/** Bande de photos de l'accueil : une par équipe, renouvelée chaque jour. Rien ne s'affiche avant trois photos. */
export function HomeGallery({photos}:{photos:{url:string;alt?:string;team:string}[]}){
 if(photos.length<3)return null;
 return <section className="ah-home-gallery" aria-labelledby="home-gallery"><Container><div className="ah-home-gallery-head"><h2 id="home-gallery">La Meute <span>en images</span></h2><Link href="/galerie">Toute la galerie <i className="fa-solid fa-arrow-right" aria-hidden="true"/></Link></div></Container>
 <div className="ah-home-gallery-row" data-count={photos.length}>{photos.map(p=>
  <Link key={p.url} href="/galerie">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.url} srcSet={photoSet(p.url)} sizes="(max-width:700px) 240px, 320px" alt={p.alt||p.team} loading="lazy"/><span>{p.team}</span></Link>)}</div></section>;
}
