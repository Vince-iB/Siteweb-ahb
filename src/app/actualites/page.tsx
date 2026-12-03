import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import type {NewsItem} from "@/data/types";
import {getSite,newsItems,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";
import Link from "next/link";

const defaultMetadata: Metadata = {
  title: "Actualités",
  description: "Toute l'actualité de l'Avignon Handball : vie du club, équipes et événements.",
  alternates: { canonical: "/actualites" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"actualites");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


const dateFormatter = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export default async function ActualitesPage() {const data=await getSite();const page=pageOf(data,"actualites");const latestNews=newsItems(data);
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider3.jpg")}
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className={`object-cover ${page?.mobile_cover_url?"hidden sm:block":""}`} style={{objectPosition:["center","top","bottom","left","right"].includes(page?.cover_position||"")?page?.cover_position:"center"}}
          />
          {page?.mobile_cover_url&&<Image src={safeImage(page.mobile_cover_url)} alt="" fill sizes="100vw" className="object-cover sm:hidden" style={{objectPosition:["center","top","bottom","left","right"].includes(page?.cover_position||"")?page?.cover_position:"center"}}/>}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/85 to-club-blue-darkest/40"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest/90 via-club-blue-darkest/40 to-transparent"
          />
        </div>

        <Container className="relative py-28 sm:py-40">
          <span className="inline-block rounded-full border border-white/15 bg-club-blue-darkest/40 px-4 py-1.5 font-subtitle text-xs tracking-[0.2em] text-club-text uppercase backdrop-blur-sm">
            Le club en action
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Actualités'?page.title:<> 
            ACTUALITÉS
           </>}</h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            Vie du club, équipes, événements&nbsp;: tout ce qui se passe à l&apos;Avignon Handball,
            saison après saison.
          </>}</p>
        </Container>
      </section>
      <PageContent page={page} bodyOnly/>

      <div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="ACTUS" />
        <DotPattern />

        <Container className="relative">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {!latestNews.length&&<p>Aucune actualité publiée.</p>}{latestNews.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.08}>
                <Link href={`/actualites/${item.slug}`} className="group block drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                  <div className="clip-corner relative aspect-[4/3] w-full overflow-hidden bg-club-blue-mid">
                    <Image
                      src={item.imageUrl}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
                      <h2 className="font-display text-2xl uppercase tracking-wide text-white mt-1">
                        {item.title}
                      </h2>
                      <p className="font-sans text-club-text-muted mt-2 text-sm leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </main>
  );
}
