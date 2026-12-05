"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CircleScribble } from "@/components/ui/CircleScribble";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const SOCIAL_LINKS = [
  {
    key: "instagram",
    href: "https://www.instagram.com/avignonhandballofficiel",
    label: "Instagram Avignon Handball",
    icon: "fa-instagram",
  },
  {
    key: "facebook",
    href: "https://www.facebook.com/avignonhandballofficiel",
    label: "Facebook Avignon Handball",
    icon: "fa-facebook",
  },
];

export function Footer({slogan,footer,version}:{slogan?:string;footer?:string;version:string}) {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <footer className="mt-auto border-t-2 border-club-yellow bg-club-blue-darkest">
      <Container className="py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white">
            AVIGNON <span className="text-club-yellow">HANDBALL</span> <small className="font-sans text-[10px] font-normal text-club-text-muted tracking-normal whitespace-nowrap align-baseline">v{version}</small>
          </p>
          <p className="font-subtitle text-club-text-muted mt-2">{slogan||"La Force d’un Clan"}</p>
        </div>

        <div className="font-subtitle text-sm text-club-text">
          <p className="uppercase tracking-wide text-club-yellow mb-2">Le club</p>
          <ul className="space-y-1">
            <li><Link href="/projet-club" className="hover:text-club-yellow">Le Projet Club</Link></li>
            <li><Link href="/ahkademie" className="hover:text-club-yellow">Ah&apos;Kademie</Link></li>
            <li><Link href="/seniors" className="hover:text-club-yellow">Seniors</Link></li>
            <li><Link href="/partenaires" className="hover:text-club-yellow">Nos partenaires</Link></li>
          </ul>
        </div>

        <div className="font-subtitle text-sm text-club-text">
          <p className="uppercase tracking-wide text-club-yellow mb-2">Suivre le club</p>
          <ul className="space-y-1">
            <li><Link href="/actualites" className="hover:text-club-yellow">Actualités</Link></li>
            <li><Link href="/contact" className="hover:text-club-yellow">Contact</Link></li>
            <li><Link href="/installations" className="hover:text-club-yellow">Installations</Link></li>
            <li><Link href="/entrainements" className="hover:text-club-yellow">Entraînements</Link></li>
            <li><Link href="/organigramme" className="hover:text-club-yellow">Organigramme</Link></li>
            <li><Link href="/conventions" className="hover:text-club-yellow">Conventions</Link></li>
            <li><Link href="/labels" className="hover:text-club-yellow">Labels</Link></li>
            <li><Link href="/paroles-coachs" className="hover:text-club-yellow">Paroles de coachs</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-club-yellow">Mentions légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-club-yellow">Confidentialité</Link></li>
          </ul>
          <p className="uppercase tracking-wide text-club-yellow mt-5 mb-3">Nous suivre</p>
          <div className="flex items-center gap-2" onMouseLeave={() => setHoveredSocial(null)}>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                onMouseEnter={() => setHoveredSocial(social.key)}
                className="group relative flex h-14 w-14 items-center justify-center"
              >
                {hoveredSocial === social.key && (
                  <CircleScribble
                    animate={!prefersReducedMotion}
                    className="pointer-events-none absolute inset-0 text-club-yellow"
                  />
                )}
                <i
                  className={`fa-brands ${social.icon} relative text-xl text-club-text transition-colors duration-300 group-hover:text-club-yellow`}
                />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/5 py-4">
        <Container>
          <p className="font-subtitle text-xs text-club-text-muted text-center">
            {footer||`© ${new Date().getFullYear()} Avignon Handball. Tous droits réservés.`}
          </p>
        </Container>
      </div>
    </footer>
  );
}
