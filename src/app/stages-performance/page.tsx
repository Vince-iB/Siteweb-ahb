import type {Metadata} from 'next';
import Link from 'next/link';
import {getSite,pageOf} from '@/lib/site';
import {getStageContent} from '@/lib/stageContent';
import {VisualPage} from '@/components/site/VisualPage';
import {SectionHero} from '@/components/site/SectionHero';
import {IvoryCard} from '@/components/ui/IvoryCard';
import {Container} from '@/components/ui/Container';
import {StageCards} from '@/components/site/StageContent';
export const metadata:Metadata={title:'Les stages',description:'Découvrez les stages d’Avignon Handball et les modalités d’inscription.',alternates:{canonical:'/stages-performance'}};
export default async function StagesPage(){const [data,content]=await Promise.all([getSite('core'),getStageContent()]);const page=pageOf(data,'stages-performance');return <VisualPage slug="stages-performance" page={page} hero={<SectionHero title="Les stages" subtitle="Découvrir, progresser et partager la passion du handball." page={page}/>} slots={{'native-1':<Container className="ah-premium-body"><IvoryCard title="Le calendrier des stages"><p className="mb-6">Nos stages Hand &amp; Fun sont ouverts à tous, licenciés ou non.</p>{!content.available?<p>Le calendrier des stages est temporairement indisponible.</p>:content.stages.length?<>{[...new Set(content.stages.map(s=>s.season||'Autres éditions'))].sort().reverse().map(season=><section key={season} className="mb-12"><h3 className="font-display text-2xl mb-4">{season==='Autres éditions'?season:'Saison '+season}</h3><StageCards stages={content.stages.filter(s=>(s.season||'Autres éditions')===season)}/></section>)}</>:<div className="max-w-2xl space-y-4"><p>Les prochaines dates de stage seront annoncées ici dès qu’elles seront confirmées. Pour connaître les catégories concernées et les conditions d’inscription, contactez le club.</p><Link className="inline-flex rounded-full bg-club-yellow text-club-blue-darkest px-5 py-3 font-semibold" href="/contact">Se renseigner auprès du club</Link></div>}</IvoryCard></Container>}}/>;}
