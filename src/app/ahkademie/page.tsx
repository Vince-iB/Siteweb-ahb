import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { ahKademieStages as stageDesign } from "@/data/ahkademie";
import {getSite,isSenior,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";

const defaultMetadata: Metadata = {
  title: "Ah'Kademie",
  description:
    "De nos Louveteaux aux Chasseurs, l'Ah'Kademie forme les jeunes handballeurs de l'Avignon Handball, de 3 à 17 ans.",
  alternates: { canonical: "/ahkademie" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"ahkademie");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


const QUICK_LINKS = stageDesign.map((stage) => ({ href: `#${stage.slug}`, label: stage.name }));

export default async function AhKademiePage() {const data=await getSite();const page=pageOf(data,"ahkademie");const ahKademieStages=stageDesign.map(stage=>({...stage,categories:data.teams.filter(t=>{if(isSenior(t))return false;const g=`${t.group||''} ${t.category||''} ${t.name}`;const target=/louveteau|baby/i.test(g)?'louveteaux':/chasseur|(?:U|-|M)\s*(15|17|18)/i.test(g)?'chasseurs':'eclaireurs';return stage.slug===target;}).map(t=>({name:t.name,detail:t.category||'',href:`/equipes/${t.id}`}))}));
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider6.jpg")}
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
            Saison 2026 / 2027
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Ah’Kademie'?page.title:<> 
            L&apos;AH&apos;<span className="text-club-yellow">KADEMIE</span>
           </>}</h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            De nos Louveteaux aux Chasseurs, l&apos;Ah&apos;Kademie est le cœur battant du club. Chaque
            catégorie est encadrée par des éducateurs passionnés qui transmettent bien plus que du
            handball&nbsp;: des valeurs, une ambition, un caractère.
          </>}</p>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 mt-10 border-t border-white/10 pt-6 max-w-2xl">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-subtitle text-xs uppercase tracking-[0.15em] text-club-text-muted transition-colors hover:text-club-yellow"
              >
                {link.label} →
              </a>
            ))}
          </nav>
        </Container>
      </section>
      <PageContent page={page} bodyOnly/>
      <div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="KADEMIE" />
        <DotPattern />

        <Container className="relative">
          <div className="relative border-l-2 border-club-yellow-hover/30 pl-8 sm:pl-10 space-y-20">
            {ahKademieStages.map((stage, i) => (
              <div key={stage.slug} id={stage.slug} className="relative scroll-mt-24">
                <Reveal delay={i * 0.08}>
                  <span
                    aria-hidden
                    className="absolute -left-[41px] sm:-left-[49px] top-1.5 h-3.5 w-3.5 rounded-full bg-club-yellow-hover ring-4 ring-background"
                  />

                  <div className="flex items-center gap-4">
                    <Image
                      src={stage.icon}
                      alt=""
                      aria-hidden
                      width={86}
                      height={100}
                      className="h-14 w-auto sm:h-16"
                    />
                    <p className="font-display text-4xl sm:text-5xl text-club-blue tracking-wide">
                      {stage.name}
                    </p>
                  </div>

                  <p className="font-sans text-ink-muted mt-4 max-w-xl leading-relaxed">
                    {stage.description}
                  </p>

                  <ul className="flex flex-wrap gap-3 mt-6">
                    {stage.categories.map((category) => (
                      <li key={category.href} className="clip-corner min-w-[150px] bg-club-blue-mid px-4 py-3">
                        <p className="font-subtitle text-sm font-semibold uppercase tracking-wide text-white">
                          <Link href={category.href}>{category.name}</Link>
                        </p>
                        <p className="font-subtitle text-xs uppercase tracking-wide text-club-yellow-alt mt-0.5">
                          {category.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <section className="stripes-dark relative overflow-hidden py-20 sm:py-24">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">Rejoindre le club</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">REJOIGNEZ L&apos;AH&apos;KADEMIE</h2>
          <p className="font-sans text-club-text mt-4 leading-relaxed">
            Une question sur les inscriptions, les horaires d&apos;entraînement ou la catégorie de votre
            enfant&nbsp;? Notre équipe vous répond sous 48h.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
          >
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            Nous contacter
          </Link>
        </Container>
      </section>
    </main>
  );
}
