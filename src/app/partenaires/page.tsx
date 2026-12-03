import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { PartnerLogo } from "@/components/partners/PartnerLogo";
import {getSite,partnerItems,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";

const defaultMetadata: Metadata = {
  title: "Nos partenaires",
  description:
    "Les entreprises et partenaires qui soutiennent l'Avignon Handball saison après saison.",
  alternates: { canonical: "/partenaires" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"partenaires");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function PartenairesPage() {const data=await getSite();const partners=partnerItems(data);const page=pageOf(data,"partenaires");
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider2.jpg")}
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
            Ils nous soutiennent
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Nos partenaires'?page.title:<> 
            NOS PARTENAIRES
           </>}</h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            Le club avance aussi grâce à eux. Un grand merci aux entreprises et commerçants qui
            soutiennent l&apos;Avignon Handball saison après saison.
          </>}</p>
        </Container>
      </section>
      <PageContent page={page} bodyOnly/>

      <div className="relative overflow-hidden py-20 sm:py-28">
        <DotPattern />

        <Container className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {!partners.length&&<p>Aucun partenaire publié.</p>}{partners.map((partner, i) => (
              <Reveal key={partner.name} delay={i * 0.05}>
                <PartnerLogo partner={partner} className="h-32" />
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <section className="stripes-dark relative overflow-hidden py-20 sm:py-24">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">
            Devenir partenaire
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">SOUTENEZ LA MEUTE</h2>
          <p className="font-sans text-club-text mt-4 leading-relaxed">
            Visibilité locale, événements, lien avec nos licenciés&nbsp;: devenir partenaire
            de l&apos;Avignon Handball, c&apos;est s&apos;associer à un club ancré dans sa ville.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
          >
            <i className="fa-solid fa-handshake" aria-hidden="true" />
            Devenir partenaire
          </a>
        </Container>
      </section>
      
    </main>
  );
}
