import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { TeamCard } from "@/components/team/TeamCard";
import {getSite,teamItems,isSenior,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";

const defaultMetadata: Metadata = {
  title: "Les Séniors",
  description:
    "Les 6 équipes séniors de l'Avignon Handball : Nationale 3, Excellence Région, Départementale et Loisirs, féminines et masculines.",
  alternates: { canonical: "/seniors" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"seniors");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function SeniorsPage() {const data=await getSite();const seniorsTeams=teamItems(data.teams.filter(isSenior));const page=pageOf(data,"seniors");
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider5.jpg")}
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
            6 équipes, un seul état d&apos;esprit
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Les Séniors'?page.title:<> 
            LES <span className="text-club-yellow">SÉNIORS</span>
           </>}</h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            De la Départementale à la Nationale 3, nos équipes seniors portent haut les couleurs
            d&apos;Avignon chaque week-end.
          </>}</p>
        </Container>
      </section>
      <PageContent page={page} bodyOnly/>
      <div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="SÉNIORS" />
        <DotPattern />

        <Container className="relative">
          <p className="font-subtitle text-xl sm:text-2xl text-club-gold italic font-semibold max-w-2xl">
            Ici, on ne joue pas juste pour gagner — on joue pour faire vibrer Avignon.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {!seniorsTeams.length&&<p>Aucune équipe senior disponible.</p>}{seniorsTeams.map((team, i) => (
              <Reveal key={team.slug} delay={i * 0.06}>
                <TeamCard team={team} size="lg" badge={false} />
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <section className="stripes-dark relative overflow-hidden py-20 sm:py-24">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">Envie de jouer ?</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">REJOIGNEZ UNE ÉQUIPE</h2>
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
      </section>
    </main>
  );
}
