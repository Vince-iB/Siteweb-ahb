import type {Metadata} from 'next';
import {getSite,pageOf} from '@/lib/site';
import {getStageContent} from '@/lib/stageContent';
import {VisualPage} from '@/components/site/VisualPage';
import {SectionHero} from '@/components/site/SectionHero';
import {Container} from '@/components/ui/Container';
import {StageCards} from '@/components/site/StageContent';
export const metadata:Metadata={title:'Stages Performance',description:'Découvrez les stages Performance et les modalités d’inscription.'};
export default async function StagesPage(){const [data,content]=await Promise.all([getSite(),getStageContent()]);const page=pageOf(data,'stages-performance');return <VisualPage slug="stages-performance" page={page} hero={<SectionHero title="Stages Performance" subtitle="Se perfectionner, progresser et partager la passion du handball." page={page}/>} slots={{'native-1':<Container className="py-12 sm:py-16"><h2 className="font-display text-4xl mb-6">Les stages de la saison</h2>{!content.available?<p>Le calendrier des stages est temporairement indisponible.</p>:content.stages.length?<StageCards stages={content.stages}/>:<p>Les prochains stages seront annoncés ici.</p>}</Container>}}/>;}
