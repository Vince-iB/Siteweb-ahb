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
import { groupPartners, categoryOf, partnerCategories } from "@/lib/partnerGroups";
import {getSite,partnerItems,pageOf,safeImage} from "@/lib/site";

const defaultMetadata: Metadata = {
  title: "Nos partenaires",
  description:
    "Les entreprises et partenaires qui soutiennent l'Avignon Handball saison après saison.",
  alternates: { canonical: "/partenaires" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite('partners'),"partenaires");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


export default async function PartenairesPage({searchParams}:{searchParams:Promise<{vue?:string;secteur?:string}>}) {const params=await searchParams;const vue=params.vue||"tous";const initialCategory=params.secteur==="Restauration"?"Restauration":"";const data=await getSite('partners');const partners=partnerItems(data);const {institutional,other}=groupPartners(partners);const page=pageOf(data,"partenaires");const categories=partnerCategories(partners);const selected=vue==='tous'||vue==='carte'?null:categories.find(c=>c.id===vue);const visible=vue==='tous'?other:selected?other.filter(p=>categoryOf(p).id===selected.id):[];
  const logo=(partner:typeof visible[number],i:number)=><Reveal key={partner.id||partner.name} delay={Math.min(i*0.04,0.3)} className="min-w-0"><PartnerLogo partner={partner} className={'h-36 border border-club-gold/60 '+(categoryOf(partner).ranked?'ah-tier-'+(partner.tier||'standard'):'')}/></Reveal>;
  return (
    <VisualPage slug="partenaires" page={page} hero={<PartenairesVisualHero/>} slots={{'native-1':(<div className="ah-partners-directory relative overflow-hidden py-12 sm:py-16">
        <DotPattern />

        <Container className="relative">
          <nav className="ah-partner-tabs ah-team-subtabs" aria-label="Nos partenaires">{[['tous','Tous nos partenaires'],...categories.map(c=>[c.id,c.label]),['carte','Carte des partenaires']].map(([key,title])=><Link className={vue===key?'is-active':''} aria-current={vue===key?'page':undefined} href={key==='tous'?'/partenaires':'/partenaires?vue='+encodeURIComponent(key)} key={key}>{categories.find(c=>c.id===key)?.color&&<span className="ah-partner-category-dot" style={{backgroundColor:categories.find(c=>c.id===key)?.color}} aria-hidden="true"/>}{title}</Link>)}</nav>
          {(vue==='tous'||vue==='institutionnels')&&<InstitutionalPartners partners={institutional}/>}
          {vue==='tous'&&<div className="ah-partners-overview">
            <div className="ah-partners-map-tile"><Suspense fallback={<p role="status">Chargement de la carte…</p>}><ClubMap data={data} mode="partners" preview/></Suspense></div>
            <div className="ah-partners-directory-grid ah-partners-logo-mosaic">{visible.slice(0,8).map(logo)}</div>
          </div>}
          {(vue==='tous'||(selected&&selected.id!=='institutionnels'))&&<div className="ah-partners-directory-grid grid grid-cols-2 sm:grid-cols-4 gap-6">
            {(vue==='tous'?visible.slice(8):visible).map(logo)}
            {!partners.length&&<p>Aucun partenaire publié.</p>}
          </div>}
          {vue==='carte'&&<Suspense fallback={<p role="status">Chargement de la carte…</p>}><ClubMap data={data} mode="partners" initialCategory={initialCategory}/></Suspense>}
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
