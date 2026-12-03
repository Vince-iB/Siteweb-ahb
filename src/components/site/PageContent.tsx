import {Container} from '@/components/ui/Container';
import type {SitePage} from '@/lib/site';
export function PageContent({page}:{page?:SitePage}){if(!page?.body&&!page?.intro)return null;return <Container className="py-10 sm:py-14"><article className="max-w-3xl"><h2 className="font-display text-4xl text-club-blue uppercase">{page.title}</h2>{page.intro&&<p className="text-xl mt-3 text-ink-muted">{page.intro}</p>}{page.body&&<div className="whitespace-pre-wrap leading-relaxed mt-5 text-ink">{page.body}</div>}</article></Container>}
