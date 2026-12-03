import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { clubHistory } from "@/data/club";
import {getSite,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";

const defaultMetadata: Metadata = {
  title: "Le Projet Club",
  description:
    "Histoire, projet technique et valeurs de l'Avignon Handball : la force d'un clan depuis 1971.",
  alternates: { canonical: "/projet-club" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"projet-club");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


const QUICK_LINKS = [
  { href: "#histoire", label: "Histoire" },
  { href: "#projet-technique", label: "Projet technique" },
  { href: "#staff", label: "Le staff" },
  { href: "#installations", label: "Installations" },
];

export default async function ProjetClubPage() {const data=await getSite();const page=pageOf(data,"projet-club");const ffhbLabels=data.labels.map(x=>x.title);const clubStaff=data.people.map(x=>x.name);
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider4.jpg")}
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
            Histoire · Projet · Valeurs
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Le Projet Club'?page.title:<> 
            LE PROJET
            <br />
            <span className="text-club-yellow">CLUB</span>
           </>}</h1>
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase mt-4">
            La Force d&apos;un Clan
          </p>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            Du cœur du Vaucluse aux parquets de France — l&apos;histoire d&apos;un club qui grandit
            sans jamais oublier ses valeurs.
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
        <Watermark word="CLUB" />
        <DotPattern />

        <Container className="relative space-y-24 sm:space-y-32">
          <div id="histoire" className="scroll-mt-24">
            <SectionTitle eyebrow="Depuis 1971" title="NOTRE HISTOIRE" align="left" />

            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 mt-14 items-start">
              <div className="relative border-l-2 border-club-yellow-hover/30 pl-8 sm:pl-10 space-y-10">
                {clubHistory.map((milestone, i) => (
                  <Reveal key={milestone.year} delay={i * 0.07} className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-[41px] sm:-left-[49px] top-1.5 h-3.5 w-3.5 rounded-full bg-club-yellow-hover ring-4 ring-background"
                    />
                    <p className="font-display text-4xl sm:text-5xl text-club-blue tracking-wide">
                      {milestone.year}
                    </p>
                    <p className="font-sans text-ink-muted mt-1 max-w-xl leading-relaxed">
                      {milestone.text}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.15} className="lg:sticky lg:top-24">
                <div className="clip-corner relative aspect-[4/3] w-full overflow-hidden drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/images/1-scaled.jpg"
                    alt="Entrée du gymnase André Gimard, salle historique de l'Avignon Handball"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-subtitle text-xs uppercase tracking-[0.15em] text-ink-muted mt-3">
                  Gymnase André Gimard — notre salle historique
                </p>
              </Reveal>
            </div>
          </div>

          <div id="projet-technique" className="scroll-mt-24">
            <SectionTitle
              eyebrow="Formation · Excellence · Engagement"
              title="NOTRE PROJET TECHNIQUE"
              align="left"
            />

            <div className="grid sm:grid-cols-2 gap-10 mt-12">
              <Reveal className="relative">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-10 -left-2 font-display text-8xl text-club-blue/[0.08] select-none"
                >
                  01
                </span>
                <p className="relative font-display uppercase text-2xl text-ink tracking-wide">
                  Former &amp; Accompagner
                </p>
                <p className="relative font-sans text-ink-muted mt-3 leading-relaxed">
                  Au cœur du projet sportif, la formation du jeune joueur est un axe prioritaire.
                  Elle repose sur des objectifs comportementaux clairs, adaptés à chaque étape de
                  progression, offrant des repères solides aux entraîneurs et garantissant une
                  continuité pédagogique entre les catégories.
                </p>
              </Reveal>
              <Reveal delay={0.08} className="relative">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-10 -left-2 font-display text-8xl text-club-blue/[0.08] select-none"
                >
                  02
                </span>
                <p className="relative font-display uppercase text-2xl text-ink tracking-wide">
                  Décloisonnement
                </p>
                <p className="relative font-sans text-ink-muted mt-3 leading-relaxed">
                  Cette philosophie inclut une politique de décloisonnement : en fonction de ses
                  aptitudes, un joueur peut évoluer ponctuellement dans une autre catégorie,
                  enrichissant ainsi son expérience et sa vision du jeu collectif.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.16} className="mt-14">
              <p className="font-subtitle text-sm tracking-[0.2em] text-club-gold uppercase mb-4">
                Nos labels officiels FFHandball
              </p>
              <ul className="flex flex-wrap gap-3">
                {ffhbLabels.map((label) => (
                  <li
                    key={label}
                    className="clip-corner bg-club-blue-darkest px-4 py-2 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-yellow"
                  >
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.22} className="mt-16 border-t border-club-blue/10 pt-10">
              <p className="font-sans text-ink-muted max-w-xl leading-relaxed">
                Ces distinctions sont le fruit de l&apos;engagement quotidien des bénévoles,
                entraîneurs et dirigeants, fidèles aux valeurs du club&nbsp;:
              </p>
              <p className="font-display text-4xl sm:text-5xl text-club-blue tracking-wide mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span>FORCE</span>
                <span className="text-club-gold text-2xl sm:text-3xl" aria-hidden>
                  ·
                </span>
                <span>AGILITÉ</span>
                <span className="text-club-gold text-2xl sm:text-3xl" aria-hidden>
                  ·
                </span>
                <span>COMPLÉMENTARITÉ</span>
              </p>
            </Reveal>
          </div>
        </Container>
      </div>

      <section id="staff" className="stripes-dark relative overflow-hidden py-20 sm:py-28 scroll-mt-24">
        <Container className="relative">
          <SectionTitle
            eyebrow="Engagement · Expertise · Transmission"
            title="LE STAFF"
            text="Au cœur du club, une équipe experte mobilise son savoir-faire et son engagement pour accompagner les équipes et développer les activités."
            align="left"
            theme="dark"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-12">
            {clubStaff.map((name, i) => {
              const [first, ...rest] = name.split(" ");
              const last = rest.join(" ");
              return (
                <Reveal key={name} delay={i * 0.06}>
                  <div className="clip-corner relative aspect-[3/4] overflow-hidden bg-club-blue-mid p-4 flex flex-col justify-end drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                    <span
                      aria-hidden
                      className="absolute left-4 top-4 bottom-4 w-0.5 bg-club-yellow/40"
                    />
                    <p className="font-subtitle text-xs uppercase tracking-[0.2em] text-club-yellow-alt">
                      {first}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl leading-none text-white mt-1">
                      {last.toUpperCase()}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
      
      <div id="installations" className="relative overflow-hidden py-20 sm:py-28 scroll-mt-24">
        <DotPattern />
        <Container className="relative">
          <SectionTitle eyebrow="Nos terrains" title="LES INSTALLATIONS" />

          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            <Reveal className="sm:row-span-2">
              <div className="clip-corner relative aspect-[4/3] sm:aspect-auto sm:h-full w-full overflow-hidden drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
                <Image
                  src="/images/1-scaled.jpg"
                  alt="Façade du gymnase André Gimard à Avignon"
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-club-blue-darkest/90 to-transparent"
                />
                <p className="absolute bottom-5 left-5 font-display text-2xl sm:text-3xl text-white tracking-wide flex items-center gap-3">
                  <i className="fa-solid fa-location-dot text-club-yellow text-xl" aria-hidden="true" />
                  GYMNASE ANDRÉ GIMARD
                </p>
              </div>
            </Reveal>

            {data.facilities.map(f=>f.name).map((venue, i) => (
              <Reveal key={venue} delay={0.08 + i * 0.06}>
                <div className="clip-corner relative flex aspect-[16/9] w-full items-end overflow-hidden bg-gradient-to-br from-club-blue-accent via-club-blue to-club-blue-darkest p-5">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-20 mix-blend-screen bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]"
                  />
                  <p className="relative font-display text-xl sm:text-2xl text-white tracking-wide flex items-center gap-3">
                    <i className="fa-solid fa-location-dot text-club-yellow text-lg" aria-hidden="true" />
                    {venue.toUpperCase()}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image src="/images/fond2.png" alt="" aria-hidden fill sizes="100vw" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/80 to-club-blue-darkest/50"
          />
        </div>

        <Container className="relative text-center max-w-2xl">
          <Reveal>
            <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">
              Rejoignez l&apos;aventure
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">REJOIGNEZ LA MEUTE</h2>
            <p className="font-sans text-club-text mt-4 leading-relaxed">
              Partenaire ou bénévole, vous faites partie de la meute. Votre engagement nous permet de
              former, de compétir et de faire grandir le handball avignonnais saison après saison.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="mailto:contact@avignonhandball.fr?subject=Devenir%20partenaire"
                className="inline-flex items-center gap-2 rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
              >
                <i className="fa-solid fa-handshake" aria-hidden="true" />
                Devenir partenaire
              </a>
              <a
                href="mailto:contact@avignonhandball.fr?subject=Devenir%20b%C3%A9n%C3%A9vole"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-club-yellow hover:text-club-yellow"
              >
                <i className="fa-solid fa-hand-holding-heart" aria-hidden="true" />
                Devenir bénévole
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
