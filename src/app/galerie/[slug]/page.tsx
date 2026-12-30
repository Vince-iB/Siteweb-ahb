import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Container} from '@/components/ui/Container';
import {TeamShow} from '@/components/gallery/TeamShow';
import {dateLabel,getClubAlbums} from '@/lib/site';
import {clubAlbums} from '@/lib/teamAlbums';
type Props={params:Promise<{slug:string}>};
const find=async(slug:string)=>{const raw=(await getClubAlbums()).find(a=>a.slug===slug),album=raw&&clubAlbums([raw])[0];return album?{...album,posts:raw.posts||[]}:null;};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params,a=await find(slug),description=a?`${a.name} : ${a.photos.length} photo${a.photos.length>1?'s':''} d’Avignon Handball.`:undefined;
 return {title:a?.name||'Galerie photos',description,alternates:{canonical:`/galerie/${slug}`},robots:{index:true,follow:true,noimageindex:true},...(a?{openGraph:{title:a.name,description,images:[a.photos[0].url]}}:{})};
}
export default async function AlbumPage({params}:Props){
 const a=await find((await params).slug);if(!a)notFound();
 return <main id="main-content" className="ah-premium ah-gallery-page"><Container className="ah-album">
  <Link href="/galerie">Toutes les galeries</Link><h1>{a.name}</h1><p>{[a.date&&dateLabel(a.date),`${a.photos.length} photo${a.photos.length>1?'s':''}`].filter(Boolean).join(', ')}</p>
  <TeamShow photos={a.photos} name={a.name}/>
  {a.posts.map(p=><Link key={p.slug} href={`/actualites/${p.slug}`} className="ah-album-post">Lire l’article : {p.title}</Link>)}
 </Container><Container className="ah-gallery-note"><p>Une photo à retirer ? <Link href="/contact">Écrivez au club</Link>.</p></Container></main>;
}
