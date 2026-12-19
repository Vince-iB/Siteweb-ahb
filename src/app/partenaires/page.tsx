import Link from "next/link";
import {Suspense} from "react";
import ClubMap from '@/components/site/ClubMap';
import {NativeText} from "@/components/site/VisualPage";
import {VisualPage} from '@/components/site/VisualPage';
import {PartenairesVisualHero} from '@/components/site/OriginalVisualHeroes';
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { PartnerLogo } from "@/components/partners/PartnerLogo";
import { InstitutionalPartners } from "@/components/partners/InstitutionalPartners";
import { groupPartners } from "@/lib/partnerGroups";
import {getSite,partnerItems,pageOf,safeImage} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Nos partenaires",
  description:
    "Les entreprises et partenaires qui soutiennent l'Avignon Handball saison après saison.",
  alternates: { canonical: "/partenaires" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('partners'),"partenaires");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function PartenairesPage({searchParams}:{searchParams:Promise<{vue?:string}>}) {const vue=(await searchParams).vue||"tous";const data=await getSite('partners');const partners=partnerItems(data);const {institutional,other}=groupPartners(partners);const page=pageOf(data,"partenaires");const solidaires=other.filter(p=>/ligue contre le cancer|croix.rouge|restos du c[œo]eur|secours populaire|secours catholique|unicef/i.test(p.name));const businesses=other.filter(p=>!solidaires.includes(p));
  return (
    <VisualPage slug="partenaires" page={page} hero={<PartenairesVisualHero/>} slots={{'native-1':(<div className="ah-partners-directory relative overflow-hidden py-12 sm:py-16">
        <DotPattern />

        <Container className="relative">
          <nav className="ah-partner-tabs ah-team-subtabs" aria-label="Nos partenaires">{[['tous','Tous nos partenaires'],['institutionnels','Institutionnels'],['solidaires','Solidaires'],['carte','Carte des partenaires']].map(([key,title])=><Link className={vue===key?'is-active':''} aria-current={vue===key?'page':undefined} href={key==='tous'?'/partenaires':'/partenaires?vue='+key} key={key}>{title}</Link>)}</nav>
          {(vue==='tous'||vue==='institutionnels')&&<InstitutionalPartners partners={institutional}/>}
          {(vue==='solidaires'||vue==='tous'&&solidaires.length>0)&&<section className="ah-solidarity"><h2 className="font-display text-3xl">Nos partenaires solidaires</h2>{solidaires.length?<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">{solidaires.map(p=><PartnerLogo key={p.id||p.name} partner={p}/>)}</div>:<p>Les partenaires solidaires seront présentés ici après publication de leur fiche.</p>}</section>}
          {vue==='tous'&&
          <div className="ah-partners-directory-grid grid grid-cols-2 sm:grid-cols-4 gap-6">
            {!partners.length&&<p>Aucun partenaire publié.</p>}{businesses.map((partner, i) => (
              <Reveal key={partner.id||partner.name} delay={i * 0.05} className="min-w-0">
                <PartnerLogo partner={partner} className="h-36 border border-club-gold/60" />
              </Reveal>
            ))}
          </div>}
          {vue==='carte'&&<Suspense fallback={<p role="status">Chargement de la carte…</p>}><ClubMap data={data} mode="partners"/></Suspense>}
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
