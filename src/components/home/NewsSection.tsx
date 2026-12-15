import {PressCard} from '@/components/site/PressCard';
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import {CoachInterview} from "@/components/site/CoachInterview";
import type {SiteQuote,SiteTeam} from "@/lib/site";
import type {NewsItem} from "@/data/types";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export function NewsSection({latestNews,quotes=[],teams=[]}:{latestNews:NewsItem[];quotes?:SiteQuote[];teams?:SiteTeam[]}) {
  const featured=latestNews.filter(p=>p.featured).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))[0];
  const items=[...latestNews.filter(p=>p.slug!==featured?.slug).map(post=>({date:post.date,post,quote:null as SiteQuote|null})),...quotes.map(quote=>({date:quote.date,post:null as NewsItem|null,quote}))].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,3);
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle visualTitle="newsTitle" visualEyebrow="newsEyebrow" eyebrow="Le club en action" title="ACTUALITÉS" align="left" />
          <Link
            href="/actualites"
            className="shrink-0 font-subtitle text-sm font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:text-club-gold"
          >
            Toutes les actualités <i className="fa-solid fa-arrow-up-right-from-square ml-1 text-xs" aria-hidden="true" />
          </Link>
        </div>

        {featured&&<div className="mt-8 rounded-xl overflow-hidden bg-club-blue-darkest text-white grid md:grid-cols-2">
          <div className="relative min-h-48 aspect-[16/10] md:aspect-auto"><Image src={featured.imageUrl} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover"/></div>
          <div className="p-6 sm:p-8 flex flex-col justify-center"><p className="font-subtitle text-club-yellow text-sm uppercase tracking-widest">À la une</p><h3 className="font-display text-3xl sm:text-4xl uppercase mt-2">{featured.title}</h3>{featured.excerpt&&<p className="mt-3 text-club-text-muted">{featured.excerpt}</p>}<div><Link href={'/actualites/'+encodeURIComponent(featured.slug)} className="ah-action mt-5">Lire l'article</Link></div></div>
        </div>}
        <div className="grid gap-5 md:grid-cols-3 mt-8 items-start">
          {!items.length&&!featured&&<p>Aucune actualité publiée.</p>}{items.map(({post:item,quote}, i) => quote?<div key={"coach-"+quote.id}><CoachInterview quote={quote} team={teams.find(t=>t.id===quote.team_id)}/></div>:item?.category==='Article de presse'?<PressCard key={item.slug} slug={item.slug} title={item.title} date={item.date} image={item.imageUrl} source={item.source} excerpt={item.excerpt} pages={item.pages}/>:item?(
            <Reveal
              key={item.slug}
              delay={i * 0.1}
              className="min-w-0"
            >
              <Link href={`/actualites/${item.slug}`} className="group block drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                <div className="clip-corner relative aspect-[16/10] w-full overflow-hidden bg-club-blue-mid">
                  <Image
                    src={item.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-club-blue-darkest/95 via-club-blue-darkest/75 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-subtitle text-xs uppercase tracking-wide text-club-yellow-alt">
                      {dateFormatter.format(new Date(item.date))}
                    </p>
                    <h3
                      className={`font-display uppercase tracking-wide text-white mt-1 ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                    >
                      {item.title}
                    </h3>
                    <p className="font-sans text-club-text-muted mt-2 text-sm leading-relaxed max-w-md">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ):null)}
        </div>
      </Container>
    </section>
  );
}
