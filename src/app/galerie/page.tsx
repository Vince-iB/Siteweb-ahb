import type {Metadata} from 'next';
import Link from 'next/link';
import {Container} from '@/components/ui/Container';
import {GalleryWall} from '@/components/gallery/GalleryWall';
import {PageBanner} from '@/components/site/PageBanner';
import {getClubAlbums,getPhotoDisplay,getSite} from '@/lib/site';
import {pickedPhotos} from '@/lib/photoDisplay';
import {albumFamilies,clubAlbums,teamAlbums} from '@/lib/teamAlbums';
// Beaucoup de ces photos montrent des enfants : la page se trouve sur Google, pas les images.
export const metadata:Metadata={title:'Galerie photos',description:'Avignon Handball en photos : les équipes, des Louveteaux aux seniors, et la vie du club.',alternates:{canonical:'/galerie'},robots:{index:true,follow:true,noimageindex:true}};
export default async function GalleryPage(){
 const [data,free,display]=await Promise.all([getSite('core'),getClubAlbums(),getPhotoDisplay()]),families=albumFamilies([...clubAlbums(free),...teamAlbums(data.teams)]);
 return <main id="main-content" className="ah-premium ah-gallery-page">
 {families.length?<GalleryWall families={families} picked={pickedPhotos(families.flatMap(f=>f.albums),display.picks)}/>:<PageBanner eyebrow="Galerie photos" title={<>La Meute <span>en images</span></>} intro={data.available?'Les premières photos arrivent bientôt.':'La galerie est momentanément indisponible. Réessayez dans quelques minutes.'} image="/images/slider7.jpg"/>}
 <Container className="ah-gallery-note"><p>Une belle photo à partager, ou une photo à retirer ? <Link href="/contact">Écrivez au club</Link>.</p></Container></main>;
}
