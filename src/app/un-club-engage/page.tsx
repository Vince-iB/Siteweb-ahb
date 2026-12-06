import type {Metadata} from 'next';
import {getSite,pageOf} from '@/lib/site';
import {getStageContent} from '@/lib/stageContent';
import {VisualPage} from '@/components/site/VisualPage';
import {SectionHero} from '@/components/site/SectionHero';
import {Container} from '@/components/ui/Container';
import {EngagementCards,EngagementCounters} from '@/components/site/StageContent';
export const metadata:Metadata={title:'Un club engagé',description:'Actions éducatives, sociales et citoyennes du club.'};
export default async function EngagementPage(){const [d,c]=await Promise.all([getSite(),getStageContent()]);const page=pageOf(d,'un-club-engage');const groups=[...new Set(c.engagements.map(a=>a.season||'Autres actions'))].sort((a,b)=>b.localeCompare(a));return <VisualPage slug="un-club-engage" page={page} hero={<SectionHero title="Un club engagé" subtitle="Le handball au-delà du terrain : éducation, transmission et engagement citoyen." page={page}/>} slots={{'native-1':<Container className="py-12 sm:py-16">{!c.available?<p>Les actions sont temporairement indisponibles.</p>:!c.engagements.length?<p>Les actions du club seront présentées ici.</p>:groups.map(g=>{const actions=c.engagements.filter(a=>(a.season||'Autres actions')===g);return <section className="mb-12" key={g}><h2 className="font-display text-4xl mb-5">{g}</h2><EngagementCounters actions={actions}/><EngagementCards actions={actions}/></section>;})}</Container>}}/>;}
