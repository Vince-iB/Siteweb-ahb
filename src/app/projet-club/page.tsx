import {ProjectHistory,ProjectGallery,ProjectTechnical} from '@/components/site/ProjectContent';
import {NativeText} from "@/components/site/VisualPage";
import {VisualPage} from '@/components/site/VisualPage';
import {ProjetClubVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import {IvoryCard} from '@/components/ui/IvoryCard';
import { clubHistory } from "@/data/club";
import Link from 'next/link';
import {getTanierePage} from '@/lib/taniereData';
import {majorDates} from '@/lib/taniereHistoire.js';
import {CoachGroups,Facilities} from '@/components/site/ClubLife';
import {getSite,pageOf,safeImage,clubLifeData} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Le Projet Club",
  description:
    "Histoire, projet technique et valeurs de l'Avignon Handball : la force d'un clan depuis 1971.",
  alternates: { canonical: "/projet-club" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('club'),"projet-club");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function ProjetClubPage() {const [data,taniere]=await Promise.all([getSite('club'),getTanierePage()]);const page=pageOf(data,"projet-club");const ffhbLabels=data.labels;const history=data.settings.historyMilestones??clubHistory;const technical=data.settings.technicalSections;
  return (
    <VisualPage slug="projet-club" page={page} hero={<ProjetClubVisualHero/>} slots={{'native-1':(<div className="ah-premium-body">
        <Container className="ah-premium-stack">
          <IvoryCard id="histoire">
            <SectionTitle visualTitle="historyTitle" eyebrow="Depuis 1971" title="HISTOIRE & PALMARÈS" align="left" />

            <div className="ah-project-history mt-8">
              <ProjectHistory rows={majorDates(taniere.content.dates)} fallback={history}/>
              <ProjectGallery fallback={data.settings.historyGallery}/>
              <p className="mt-5"><Link className="ah-action" href="/taniere">La Tanière : notre histoire en photos</Link></p>
            </div>
          </IvoryCard>

          <section id="projet-technique">
            <SectionTitle visualTitle="projectTitle"
              eyebrow="Formation · Excellence · Engagement"
              title="NOTRE PROJET TECHNIQUE"
              align="left"
              theme="dark"
            />
            <ProjectTechnical fallback={technical}/>

            {ffhbLabels.length>0&&<div id="labels" className="ah-project-labels">
              <h3>Nos labels officiels FFHandball</h3>
              <ul>
                {ffhbLabels.map((label) => (
                  <li key={label.id}><Link href={`/labels#label-${label.id}`}>{label.image_url&&<img src={label.image_url} alt=""/>}{label.title}</Link></li>
                ))}
              </ul>
              <Link href="/labels" className="ah-action">Découvrir nos labels</Link>
            </div>}

            <p className="ah-project-values"><span>Force</span><span>Agilité</span><span>Complémentarité</span></p>
          </section>
        </Container>
      </div>),
'native-2':(<section id="staff" className="ah-premium-body">
        <Container className="relative">
          <SectionTitle visualTitle="staffTitle" visualText="staffText"
            eyebrow="Engagement · Expertise · Transmission"
            title="LE STAFF"
            text="Découvrez les entraîneurs et éducateurs qui accompagnent nos équipes."
            align="left"
            theme="dark"
          />

          <div className="mt-8"><CoachGroups data={clubLifeData(data)} dark staff/><Link href="/organigramme" className="ah-action mt-6">Voir l’organigramme du club</Link></div>
        </Container>
      </section>),
'native-3':(<div id="installations" className="ah-premium-body">
        <Container>
          <SectionTitle visualTitle="facilitiesTitle" eyebrow="Nos terrains" title="LES INSTALLATIONS" align="left" theme="dark" />

          <div className="mt-6"><Link href="/installations" className="ah-gold-link">Découvrir nos gymnases</Link></div>
        </Container>
      </div>),
'native-4':(<section className="ah-premium-cta relative overflow-hidden">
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
