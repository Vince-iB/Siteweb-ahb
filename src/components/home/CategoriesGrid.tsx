"use client";
import {useVisualPage,StudioText} from "@/components/site/VisualPage";
import {normalizeLayout} from "@/lib/visualPageModel";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const CATEGORIES = [
  {
    name: "AH’KADÉMIE",
    description: "Du Babyhand aux équipes nationales jeunes.",
    href: "/ahkademie",
    shield: "/images/logo-cat-ahkademie.png",
  },
  {
    name: "Seniors",
    description: "Handball en compétition, féminin et masculin.",
    href: "/seniors",
    shield: "/images/logo-cat-seniors.png",
  },
  {
    name: "Loisirs",
    description: "Le handball pour le plaisir, sans la pression du classement.",
    href: "/loisirs",
    shield: "/images/logo-cat-loisirs.png",
  },
  {
    name: "Beach'Hand",
    description: "Le handball sur sable.",
    href: "/beach-hand",
    shield: "/images/logo-cat-beachhand.png",
  },
];

import type {SiteSettings} from "@/lib/site";
import {safeImage} from "@/lib/sitePresentation";
export function CategoriesGrid({settings={}}:{settings?:SiteSettings}) {
const page=useVisualPage(), edits=normalizeLayout(page?.layout,'accueil').nativeEdits as Record<string,string>;
const visuals=[settings.categoryAhkademie,settings.categorySeniors,settings.categoryLoisirs,settings.categoryBeach];
  return (
    <section id="categories" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="ah-home-categories-title"><h2 className="font-display uppercase text-4xl sm:text-5xl text-ink">TROUVE TON HANDBALL</h2><span aria-hidden="true"/></div>
        <div className="ah-home-paths ah-home-practice-grid">
          {[[0,1],[2,3]].map((indices,g)=><section className="ah-home-practice-group" key={g}><h3>{g===0?'Les équipes en compétition':'D’autres façons de jouer'}</h3><div className="ah-home-categories-grid grid grid-cols-2 gap-3">{indices.map(i=>{const category=CATEGORIES[i];return (
            <Reveal key={category.name} delay={i * 0.08}>
              <Link href={category.href} className="ah-home-category-card group flex flex-col items-center text-center">
                <Image
                  src={safeImage(edits[`cat${i}Image`]||visuals[i],category.shield)}
                  alt=""
                  width={320}
                  height={370}
                  className="ah-home-category-shield h-32 w-auto drop-shadow-[0_15px_20px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 sm:h-40"
                />
                <p style={{color:edits[`cat${i}TitleColor`]||undefined}} className="font-display text-2xl uppercase tracking-wide text-ink mt-4 transition-colors group-hover:text-club-gold ah-category-title">
                  <StudioText id="native-1" field={`cat${i}Title`}>{edits[`cat${i}Title`]||category.name}</StudioText>
                </p>
                <p style={{color:edits[`cat${i}TextColor`]||undefined}} className="ah-home-category-description font-sans text-ink-muted mt-2 text-sm leading-relaxed">
                  <StudioText id="native-1" field={`cat${i}Text`}>{edits[`cat${i}Text`]||category.description}</StudioText>
                </p>
              </Link>
            </Reveal>
          )})}</div></section>)}
        </div><div className="text-center mt-5"><Link href="/equipes" className="ah-gold-link">Toutes les équipes &amp; activités</Link></div>
      </Container>
    </section>
  );
}
