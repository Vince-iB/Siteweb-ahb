import type {Metadata} from 'next';
import {Container} from '@/components/ui/Container';
import {Mediatheque} from '@/components/site/Mediatheque';
import {getVideoIndex} from '@/lib/site';
import {safeImage} from '@/lib/sitePresentation';
import {isUuid} from '@/lib/mediatheque';
export const metadata:Metadata={title:'Médiathèque',description:'Les vidéos et photos des équipes d’Avignon Handball, réservées au club.',alternates:{canonical:'/mediatheque'},robots:{index:false,follow:false}};
export default async function MediathequePage({searchParams}:{searchParams:Promise<{match?:string|string[]}>}){
 const [{home},query]=await Promise.all([getVideoIndex(),searchParams]),match=[query.match].flat()[0]||'';
 return <main id="main-content" className="ah-premium"><Container className="py-6 sm:py-10"><Mediatheque matchId={isUuid(match)?match:''} home={{eyebrow:home.home_eyebrow||'Contenus exclusifs Avignon Handball',title:home.home_title||'Vos vidéos et photos, simplement.',description:home.home_description||'Entrez votre code d’accès pour afficher votre sélection.',logo:home.home_logo_url?safeImage(home.home_logo_url):''}}/></Container></main>;
}
