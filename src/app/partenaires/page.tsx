import {Suspense} from "react";
import ClubMap from '@/components/site/ClubMap';
import {NativeText} from "@/components/site/VisualPage";
import {VisualPage} from '@/components/site/VisualPage';
import {PartenairesVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { DotPattern } from "@/components/ui/DotPattern";
import {PartnerDirectory} from "@/components/site/PartnerDirectory";
import {getSite,partnerItems,pageOf} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Nos partenaires",
  description:
    "Les entreprises et partenaires qui soutiennent l'Avignon Handball saison après saison.",
  alternates: { canonical: "/partenaires" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('partners'),"partenaires");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function PartenairesPage({searchParams}:{searchParams:Promise<{vue?:string;secteur?:string}>}) {const params=await searchParams;const vue=params.vue||"tous";const initialCategory=params.secteur==="Restauration"?"Restauration":"";const data=await getSite('partners');const partners=partnerItems(data);const page=pageOf(data,"partenaires");
  return (
    <VisualPage slug="partenaires" page={page} hero={<PartenairesVisualHero/>} slots={{'native-1':(<div className="ah-partners-directory relative overflow-hidden py-12 sm:py-16">
        <DotPattern />

        <Container className="relative">
          <PartnerDirectory key={vue+'|'+initialCategory} partners={partners} initialView={vue} previewMap={<Suspense fallback={<p role="status">Chargement de la carte…</p>}><ClubMap data={data} mode="partners" preview/></Suspense>} fullMap={<Suspense fallback={<p role="status">Chargement de la carte…</p>}><ClubMap data={data} mode="partners" initialCategory={initialCategory}/></Suspense>}/>
        </Container>
      </div>),
'native-2':(<section className="stripes-dark relative overflow-hidden py-20 sm:py-24">
        <Container className="relative text-center max-w-2xl">
          <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">
            Devenir partenaire
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mt-3"><NativeText field="partnersCtaTitle">SOUTENEZ LA MEUTE</NativeText></h2>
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
      </section>)}}/>
  );
}
