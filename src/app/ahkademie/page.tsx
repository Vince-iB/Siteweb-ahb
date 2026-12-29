import {activityHref,teamHref} from '@/lib/teamLinks';
import {DescriptionText} from '@/components/site/DescriptionText';
import {NativeText} from "@/components/site/VisualPage";
import {VisualPage} from '@/components/site/VisualPage';
import {AhkademieVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {IvoryCard} from '@/components/ui/IvoryCard';
import { ahKademieStages as stageDesign } from "@/data/ahkademie";
import {academyStage} from '@/lib/academyStage';
import {TeamCard} from '@/components/team/TeamCard';
import {getSite,isSenior,pageOf,teamItems} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "AH'KADÉMIE",
  description:
    "De nos Louveteaux aux Chasseurs, l'AH'KADÉMIE forme les jeunes handballeurs de l'Avignon Handball, du BabyHand aux U18.",
  alternates: { canonical: "/ahkademie" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('directory'),"ahkademie");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function AhKademiePage() {const data=await getSite('directory');const page=pageOf(data,"ahkademie");const ahKademieStages=stageDesign.map(stage=>({...stage,categories:[...data.teams.filter(t=>!isSenior(t)&&stage.slug===academyStage(t)),...data.activities.filter(a=>academyStage(a)===stage.slug&&!data.teams.some(t=>/baby/i.test(t.name)&&/baby/i.test(a.name)))].map(t=>({...teamItems([t])[0],shieldUrl:stage.icon,href:t.activity?activityHref(t):teamHref(t)}))}));
  return (
    <VisualPage slug="ahkademie" page={page} hero={<AhkademieVisualHero/>} slots={{'native-1':(<div className="ah-premium-body">
        <Container className="ah-premium-stack">
            {ahKademieStages.map((stage, i) => (
              <IvoryCard key={stage.slug} id={stage.slug} className={i%2?'ah-ivory-light':''}>
                <Reveal delay={i * 0.08}>
                  <div className="flex items-center gap-4">
                    <Image
                      src={stage.icon}
                      alt=""
                      aria-hidden
                      width={86}
                      height={100}
                      className="h-14 w-auto sm:h-16"
                    />
                    <h2 className="ah-ribbon">{stage.name}</h2>
                  </div>

                  <p className="font-sans text-ink-muted mt-4 max-w-xl leading-relaxed">
                    <DescriptionText value={stage.description}/>
                  </p>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">{stage.categories.map(category=><TeamCard key={category.slug} team={category} badge={false}/>)}</div>
                </Reveal>
              </IvoryCard>
            ))}
        </Container>
      </div>),
'native-2':(<section className="ah-premium-cta">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">Rejoindre le club</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3"><NativeText field="academyCtaTitle">REJOIGNEZ L&apos;AH&apos;KADÉMIE</NativeText></h2>
          <p className="font-sans text-club-text mt-4 leading-relaxed">
            Une question sur les inscriptions, les horaires d&apos;entraînement ou la catégorie de votre
            enfant&nbsp;? Contactez le club.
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
