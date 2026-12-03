import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DotPattern } from "@/components/ui/DotPattern";
import { Watermark } from "@/components/ui/Watermark";
import { ContactForm } from "@/components/contact/ContactForm";

const defaultMetadata: Metadata = {
  title: "Contact",
  description:
    "Une question, une demande de renseignement ou envie de rejoindre l'Avignon Handball ? Contactez le club, Gymnase André Gimard à Avignon.",
  alternates: { canonical: "/contact" },
};
export async function generateMetadata():Promise<Metadata>{const page=pageOf(await getSite(),"contact");return {...defaultMetadata,title:page?.seo_title||page?.title||defaultMetadata.title,description:page?.seo_description||page?.intro||defaultMetadata.description};}


const INFO_ITEMS = [
  {
    icon: "fa-location-dot",
    label: "Adresse",
    lines: ["Gymnase André Gimard", "200 Rue Auguste Anglès", "84000 Avignon"],
    href: "https://www.google.com/maps/search/?api=1&query=Gymnase+Andr%C3%A9+Gimard+200+Rue+Auguste+Angl%C3%A8s+84000+Avignon",
    linkLabel: "Itinéraire",
  },
  {
    icon: "fa-envelope",
    label: "Email",
    lines: ["contact@avignonhandball.fr", "Réponse sous 48h"],
    href: "mailto:contact@avignonhandball.fr",
    linkLabel: "Écrire un email",
  },
  {
    icon: "fa-clock",
    label: "Horaires bureau",
    lines: ["Lundi — Vendredi", "9h00 — 17h00"],
  },
  {
    icon: "fa-instagram",
    iconStyle: "fa-brands",
    label: "Réseaux sociaux",
    lines: ["@avignonhandballofficiel"],
    href: "https://www.instagram.com/avignonhandballofficiel",
    linkLabel: "Suivre le club",
  },
];

import {getSite,pageOf,safeImage} from "@/lib/site";
import {PageContent} from "@/components/site/PageContent";
export default async function ContactPage() {const data=await getSite();const page=pageOf(data,"contact");const info=INFO_ITEMS.map(i=>i.label==="Email"&&data.settings.contactEmail?{...i,lines:[data.settings.contactEmail],href:`mailto:${data.settings.contactEmail}`}:i);
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={safeImage(page?.cover_url,"/images/slider7.jpg")}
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
            On vous répond sous 48h
          </span>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.95] text-white mt-5">{page?.title&&page.title!=='Contact'?page.title:<> 
            NOUS <span className="text-club-yellow">CONTACTER</span>
           </>}</h1>
          <p className="font-sans text-lg text-club-text mt-4 max-w-xl leading-relaxed">{page?.intro||<>
            Une question, une demande de renseignement ou l&apos;envie de rejoindre le club&nbsp;?
            Notre équipe est à votre disposition.
          </>}</p>
        </Container>
      </section>
      <PageContent page={page} bodyOnly/>
      <div className="relative overflow-hidden py-20 sm:py-28">
        <Watermark word="CONTACT" />
        <DotPattern />

        <Container className="relative">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
            <Reveal className="stripes-dark clip-corner relative overflow-hidden p-8 sm:p-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
              <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">Informations</p>

              <ul className="mt-6 space-y-7">
                {info.map((item) => (
                  <li key={item.label} className="flex gap-4">
                    <i
                      className={`${item.iconStyle ?? "fa-solid"} ${item.icon} mt-1 w-5 text-lg text-club-yellow`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-subtitle text-xs font-semibold uppercase tracking-[0.15em] text-club-text-muted">
                        {item.label}
                      </p>
                      {item.lines.map((line) => (
                        <p key={line} className="font-sans text-club-text leading-relaxed">
                          {line}
                        </p>
                      ))}
                      {item.href && (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1.5 mt-2 font-subtitle text-xs font-semibold uppercase tracking-wide text-club-yellow transition-colors hover:text-club-yellow-alt"
                        >
                          {item.linkLabel}
                          <i className="fa-solid fa-arrow-up-right text-[10px]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm topics={data.topics}/>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="clip-corner relative mt-12 sm:mt-16 aspect-[21/9] w-full overflow-hidden drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
            <iframe
              src="https://www.google.com/maps?q=Gymnase+Andr%C3%A9+Gimard+200+Rue+Auguste+Angl%C3%A8s+84000+Avignon&output=embed"
              title="Localisation du Gymnase André Gimard"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </Reveal>
        </Container>
      </div>
    </main>
  );
}
