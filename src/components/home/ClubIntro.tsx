import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function ClubIntro() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0">
        <Image
          src="/images/pont-avignon-coucher-soleil.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-club-blue-darkest via-club-blue-darkest/90 to-club-blue-darkest/60"
        />
      </div>

      <Container className="relative">
        <Reveal>
          <p className="flex items-center gap-3 font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase">
            <span className="h-4 w-0.5 bg-club-yellow" aria-hidden />
            Le club
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wide mt-2">AVIGNON HANDBALL</h2>
          <p className="font-sans text-club-text mt-4 max-w-xl leading-relaxed">
            Fondé en 1966, l&apos;Avignon Handball évolue avec ambition et convivialité. Devenu
            L&apos;Avignon Handball en 2021, le club accueille joueuses et joueurs de tous âges dans un
            esprit déterminé, solidaire et respectueux, ancré dans la cité des papes.
          </p>
          <Link
            href="/projet-club"
            className="inline-flex items-center gap-2 mt-6 rounded-full border border-white/30 px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-club-yellow hover:text-club-yellow"
          >
            En savoir plus
            <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>

      <p className="relative mt-6 text-center font-sans text-xs text-club-text-muted/70">
        Photo : Morin Gwendal (Wikimedia Commons, CC BY-SA 3.0)
      </p>
    </section>
  );
}
