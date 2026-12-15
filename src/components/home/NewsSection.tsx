import {PressCard} from '@/components/site/PressCard';
import {EditorialCard} from '@/components/site/EditorialCard';
import Link from "next/link";
import {Container} from "@/components/ui/Container";
import {SectionTitle} from "@/components/ui/SectionTitle";
import {CoachInterview} from "@/components/site/CoachInterview";
import type {SiteQuote,SiteTeam} from "@/lib/site";
import type {NewsItem} from "@/data/types";

export function NewsSection({latestNews,quotes=[],teams=[]}:{latestNews:NewsItem[];quotes?:SiteQuote[];teams?:SiteTeam[]}) {
 const items=[...latestNews.map(post=>({date:post.date,post,quote:null as SiteQuote|null})),...quotes.map(quote=>({date:quote.date,post:null as NewsItem|null,quote}))].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,3);
 return <section className="ah-home-news py-12 sm:py-16"><Container>
  <div className="ah-home-news-heading flex flex-wrap items-end justify-between gap-6"><SectionTitle visualTitle="newsTitle" visualEyebrow="newsEyebrow" eyebrow="Le club en action" title="ACTUALITÉS DU CLUB" align="left"/><Link href="/actualites" className="shrink-0 font-subtitle text-sm font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:text-club-gold">Toutes les actualités <i className="fa-solid fa-arrow-up-right-from-square ml-1 text-xs" aria-hidden="true"/></Link></div>
  <div className="ah-home-news-grid ah-editorial-grid grid gap-5 md:grid-cols-3 mt-8">
  {!items.length&&<p className="ah-editorial-empty">Aucune actualité publiée.</p>}
  {items.map(({post:item,quote})=>quote?<CoachInterview key={'coach-'+quote.id} grid quote={quote} team={teams.find(t=>t.id===quote.team_id)}/>:item?.category==='Article de presse'?<PressCard key={item.slug} grid slug={item.slug} title={item.title} date={item.date} image={item.imageUrl} source={item.source} excerpt={item.excerpt} pages={item.pages}/>:item?<EditorialCard key={item.slug} category={item.category||'Vie du club'} title={item.title} date={item.date} href={`/actualites/${encodeURIComponent(item.slug)}`} excerpt={item.excerpt} image={item.imageUrl}/>:null)}
  </div></Container></section>;
}
