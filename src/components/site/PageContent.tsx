import {DescriptionText} from '@/components/site/DescriptionText';
import {Container} from '@/components/ui/Container';
import type {SitePage} from '@/lib/site';
export function PageContent({page,bodyOnly=false}:{page?:SitePage;bodyOnly?:boolean}){if(!page?.body&&(bodyOnly||!page?.intro))return null;return <Container className="py-10 sm:py-14"><article className="max-w-3xl">{!bodyOnly&&<h2 className="font-display text-4xl text-club-blue uppercase">{page?.title}</h2>}{!bodyOnly&&page?.intro&&<p className="text-xl mt-3 text-ink-muted"><DescriptionText value={page.intro}/></p>}{page?.body&&<div className="whitespace-pre-wrap leading-relaxed mt-5 text-ink"><DescriptionText value={page.body}/></div>}</article></Container>}
