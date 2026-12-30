import type {Metadata} from 'next';
import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {PageBanner} from '@/components/site/PageBanner';
import {PhotoGallery} from '@/components/site/PhotoGallery';
import {getSite,today} from '@/lib/site';
import {albumFamilies,dailyPhotos,teamAlbums} from '@/lib/teamAlbums';
// Beaucoup de ces photos montrent des enfants : la page se trouve sur Google, pas les images.
export const metadata:Metadata={title:'Galerie photos',description:'Les équipes d’Avignon Handball en photos, des Louveteaux aux seniors.',alternates:{canonical:'/galerie'},robots:{index:true,follow:true,noimageindex:true}};
export default async function GalleryPage(){
 const data=await getSite('core'),albums=teamAlbums(data.teams,data.posts),families=albumFamilies(albums),daily=dailyPhotos(albums,today(),5);
 return <main id="main-content" className="ah-premium ah-gallery-page">
 <PageBanner eyebrow="Galerie photos" title={<>La Meute <span>en images</span></>} intro="Matchs, entraînements, goûters et photos d’équipe : choisissez une équipe pour ouvrir son album." image="/images/slider7.jpg" anchors={families.map(f=>({id:f.id,label:f.label}))}/>
 <Container className="ah-premium-body ah-premium-stack">
 {!albums.length?<IvoryCard title="Bientôt en ligne"><p>{data.available?'Les premières photos arrivent.':'La galerie est momentanément indisponible. Réessayez dans quelques minutes.'}</p></IvoryCard>:<>
 {daily.length>2&&<IvoryCard title="Les photos du jour"><PhotoGallery mosaic priority images={daily} label="Les photos du jour"/></IvoryCard>}
 {families.map(f=><section key={f.id} id={f.id} className="ah-albums"><h2>{f.label}</h2><div className="ah-albums-grid">{f.albums.map(a=><PhotoGallery key={a.id} images={a.photos} label={`Album ${a.name}`} album={{name:a.name,detail:a.category,href:a.href}}/>)}</div></section>)}</>}
 <p className="ah-gallery-note"><i className="fa-solid fa-camera" aria-hidden="true"/> Une belle photo à partager, ou une photo à retirer ? <Link href="/contact">Écrivez au club</Link>.</p>
 </Container></main>;
}
