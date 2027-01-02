import type {Metadata} from 'next';
import {Container} from '@/components/ui/Container';
import {WeekendPhotos} from '@/components/site/WeekendPhotos';
import './photos-week-end.css';
// Photos d'équipes de jeunes : la page se partage, mais ne se trouve pas sur Google.
export const metadata:Metadata={title:'Photos du week-end',description:'La photo d’équipe de chaque match du week-end.',alternates:{canonical:'/photos-du-week-end'},robots:{index:false,follow:false,noimageindex:true}};
export default function WeekendPhotosPage(){return <main id="main-content" className="ah-premium"><Container className="py-6 sm:py-10"><WeekendPhotos/></Container></main>;}
