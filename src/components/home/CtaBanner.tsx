"use client";
import {useNativeValue,StudioText} from "@/components/site/VisualPage";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBanner() {
  const title=useNativeValue("ctaTitle"),text=useNativeValue("ctaText"),image=useNativeValue("ctaImage","/images/fond2.png");
  return (
    <section className="ah-home-join relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image src={image} alt="" aria-hidden fill sizes="100vw" className="object-cover" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-club-blue-darkest via-club-blue-darkest/80 to-club-blue-darkest/50"
        />
      </div>

      <Container className="relative text-center max-w-2xl">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.95] tracking-wide text-white">
            <StudioText id="native-6" field="ctaTitle">{title||<>Envie de jouer, de soutenir<br/><span className="text-club-yellow">ou de rejoindre le club&nbsp;?</span></>}</StudioText>
          </h2>
          <p className="font-sans text-club-text mt-6 leading-relaxed">
            <StudioText id="native-6" field="ctaText">{text||<>Nouveau joueur, parent ou futur partenaire&nbsp;: venez nous rencontrer au gymnase, à l&apos;entraînement comme en match.</>}</StudioText>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-club-yellow px-8 py-3.5 font-subtitle text-sm font-semibold uppercase tracking-wide text-club-blue-darkest transition-colors hover:bg-club-yellow-hover"
            >
              Nous écrire
            </a>
            <Link
              href="#categories"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 font-subtitle text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-club-yellow hover:text-club-yellow"
            >
              Revoir les catégories
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
