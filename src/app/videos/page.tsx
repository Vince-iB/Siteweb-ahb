import type {Metadata} from 'next';
import {Container} from '@/components/ui/Container';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {PageBanner} from '@/components/site/PageBanner';
import {VideoRoom,type MatchCard} from '@/components/site/VideoRoom';
import {getSite} from '@/lib/site';
import {matchHref} from '@/lib/navigationContext';
import {findTeam} from '@/lib/teamLinks';
export const metadata:Metadata={title:'Vidéos des matchs',description:'Les matchs d’Avignon Handball à revoir, et les photos des équipes.',alternates:{canonical:'/videos'}};
export default async function VideosPage({searchParams}:{searchParams:Promise<{equipe?:string|string[]}>}){
 const [data,query]=await Promise.all([getSite('sport'),searchParams]),key=[query.equipe].flat()[0]||'';
 const matches:MatchCard[]=data.matches.filter(m=>m.videos||m.photos).map(m=>({id:m.id,href:matchHref(m.slug||m.id),home_name:m.home_name,away_name:m.away_name,score:m.home_score!=null&&m.away_score!=null?`${m.home_score} – ${m.away_score}`:''}));
 return <main id="main-content" className="ah-premium"><PageBanner eyebrow="Vidéos des matchs" title={<>Revivez <span>les matchs</span></>} intro="Les vidéos et les photos de nos équipes, à revoir quand vous voulez." image="/images/slider7.jpg"/>
 <Container className="ah-premium-body"><IvoryCard><VideoRoom matches={matches} teams={data.teams.map(t=>({id:t.id,name:t.name}))} initialTeam={key?findTeam(data.teams,key)?.id:''}/></IvoryCard></Container></main>;
}
