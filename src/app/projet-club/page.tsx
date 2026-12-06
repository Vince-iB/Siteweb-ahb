import {PhotoGallery} from '@/components/site/PhotoGallery';
import {NativeText} from "@/components/site/VisualPage";
import {NativeImage} from "@/components/site/NativeImage";
import {VisualPage} from '@/components/site/VisualPage';
import {ProjetClubVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { clubHistory } from "@/data/club";
import Link from 'next/link';
import {CoachGroups,Facilities} from '@/components/site/ClubLife';
import {getSite,pageOf,safeImage,clubLifeData} from "@/lib/site";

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

export default async function ProjetClubPage() {const data=await getSite();const page=pageOf(data,"projet-club");const ffhbLabels=data.labels;const history=data.settings.historyMilestones??clubHistory;const technical=data.settings.technicalSections;
  return (
    <VisualPage slug="projet-club" page={page} hero={<ProjetClubVisualHero/>} slots={{'native-1':(<div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="CLUB" />
        <DotPattern />

        <Container className="relative space-y-24 sm:space-y-32">
          <div id="histoire" className="scroll-mt-24">
            <SectionTitle visualTitle="historyTitle" eyebrow="Depuis 1971" title="NOTRE HISTOIRE" align="left" />

            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 mt-14 items-start">
              <div className="relative border-l-2 border-club-yellow-hover/30 pl-8 sm:pl-10 space-y-10">
                {history.map((milestone, i) => (
                  <Reveal key={i} delay={i * 0.07} className="relative">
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
                  <NativeImage field="historyImage"
                    src="/images/1-scaled.jpg"
                    alt="Entrée du gymnase André Gimard, salle historique de l'Avignon Handball"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-subtitle text-xs uppercase tracking-[0.15em] text-ink-muted mt-3">
                  <NativeText field="historyCaption">Gymnase André Gimard — notre salle historique</NativeText>
                </p><PhotoGallery images={(data.settings.historyGallery||[]).map(url=>({url}))} label="Histoire du club"/>
              </Reveal>
            </div>
          </div>

          <div id="projet-technique" className="scroll-mt-24 ah-project-technical">
            <SectionTitle visualTitle="projectTitle"
              eyebrow="Formation · Excellence · Engagement"
              title="NOTRE PROJET TECHNIQUE"
              align="left"
            />

            {technical!==undefined?<div className="grid sm:grid-cols-2 gap-6 mt-10">{technical.map((t,i)=><article className="ah-project-block" key={i}><small>{String(i+1).padStart(2,'0')}</small><h3 className="font-display text-3xl">{t.title}</h3><p className="whitespace-pre-wrap mt-3">{t.text}</p></article>)}</div>:<div className="grid sm:grid-cols-2 gap-10 mt-12">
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
            </div>}

            <Reveal delay={0.16} className="mt-14">
              <p className="font-subtitle text-sm tracking-[0.2em] text-club-gold uppercase mb-4">
                Nos labels officiels FFHandball
              </p>
              <ul className="flex flex-wrap gap-3">
                {ffhbLabels.map((label) => (
                  <li
                    key={label.id}
                    className="clip-corner bg-club-blue-darkest px-4 py-2 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-yellow"
                  >
                    {label.image_url&&<img src={label.image_url} alt="" className="h-24 w-24 object-contain bg-white rounded p-2 mx-auto mb-2"/>}{label.title}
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
      </div>),
'native-2':(<section id="staff" className="stripes-dark relative overflow-hidden py-20 sm:py-28 scroll-mt-24">
        <Container className="relative">
          <SectionTitle visualTitle="staffTitle" visualText="staffText"
            eyebrow="Engagement · Expertise · Transmission"
            title="LE STAFF"
            text="Au cœur du club, une équipe experte mobilise son savoir-faire et son engagement pour accompagner les équipes et développer les activités."
            align="left"
            theme="dark"
          />

          <div className="mt-8"><CoachGroups data={clubLifeData(data)} dark/><Link href="/organigramme" className="ah-action mt-6">Voir l’organigramme du club</Link></div>
        </Container>
      </section>),
'native-3':(<div id="installations" className="relative overflow-hidden py-20 sm:py-28 scroll-mt-24">
        <DotPattern />
        <Container className="relative">
          <SectionTitle visualTitle="facilitiesTitle" eyebrow="Nos terrains" title="LES INSTALLATIONS" />

          <div className="mt-8"><Facilities data={clubLifeData(data)} overview/></div>
        </Container>
      </div>),
'native-4':(<section className="relative overflow-hidden py-20 sm:py-28">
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
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3"><NativeText field="projectCtaTitle">REJOIGNEZ LA MEUTE</NativeText></h2>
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
      </section>)}}/>
  );
}
