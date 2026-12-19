import {NativeText} from "@/components/site/VisualPage";
import {VisualPage} from '@/components/site/VisualPage';
import {SeniorsVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { TeamCard } from "@/components/team/TeamCard";
import {getSite,teamItems,isSenior,pageOf,safeImage} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Les Séniors",
  description:
    "Les équipes séniors de l'Avignon Handball : Nationale 3, Excellence Région, Départementale et Loisirs, féminines et masculines.",
  alternates: { canonical: "/seniors" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('directory'),"seniors");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function SeniorsPage() {const data=await getSite('directory');const seniorsTeams=teamItems(data.teams.filter(isSenior));const page=pageOf(data,"seniors");
  return (
    <VisualPage slug="seniors" page={page} hero={<SeniorsVisualHero count={seniorsTeams.length}/>} slots={{'native-1':(<div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="SÉNIORS" />
        <DotPattern />

        <Container className="relative">
          <p className="font-subtitle text-xl sm:text-2xl text-club-gold italic font-semibold max-w-2xl">
            <NativeText field="seniorsText">Ici, on ne joue pas juste pour gagner — on joue pour faire vibrer Avignon.</NativeText>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {!seniorsTeams.length&&<p>Aucune équipe senior disponible.</p>}{seniorsTeams.map((team, i) => (
              <Reveal key={team.slug} delay={i * 0.06}>
                <TeamCard team={team} size="lg" badge={false} />
              </Reveal>
            ))}
          </div>
        </Container>
      </div>),
'native-2':(<section className="stripes-dark relative overflow-hidden py-20 sm:py-24">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">Envie de jouer ?</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3"><NativeText field="seniorsCtaTitle">REJOIGNEZ UNE ÉQUIPE</NativeText></h2>
          <p className="font-sans text-club-text mt-4 leading-relaxed">
            Débutant, confirmé ou simplement envie de retrouver le plaisir du jeu&nbsp;: il y a une
            équipe senior pour vous à l&apos;Avignon Handball.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 rounded-full bg-club-yellow px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
          >
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            Nous contacter
          </Link>
        </Container>
      </section>)}}/>
  );
}
