"use client";

import { useState } from "react";
import {footerMenu} from "@/lib/siteMenu";
import {safeLink} from "@/lib/sitePresentation";

type Nav={title:string;href:string;group?:string;group_order?:number;sort_order?:number};
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import {WeekendPhotosLink} from "./WeekendPhotosLink";
import { CircleScribble } from "@/components/ui/CircleScribble";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

// TikTok is only rendered once the club's exact public profile URL is configured.
const TIKTOK_URL = process.env.NEXT_PUBLIC_AH_TIKTOK_URL?.trim();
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
  {
    key: "linkedin",
    href: "https://www.linkedin.com/company/avignon-handball84/",
    label: "LinkedIn Avignon Handball",
    icon: "fa-linkedin",
  },
  ...(TIKTOK_URL && /^https:\/\/(?:www\.)?tiktok\.com\/@[a-zA-Z0-9._]+\/?$/.test(TIKTOK_URL)
    ? [{ key: "tiktok", href: TIKTOK_URL, label: "TikTok Avignon Handball", icon: "fa-tiktok" }]
    : []),
];

export function Footer({slogan,footer,version,hordeMenu,navigation=[],configured=false,trial=false}:{slogan?:string;footer?:string;version:string;hordeMenu?:string;navigation?:Nav[];configured?:boolean;trial?:boolean}) {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const groups=footerMenu({navigation,configured,hordeMenu});

  return (
    <footer className="mt-auto border-t-2 border-club-yellow bg-club-blue-darkest">
      <Container className="py-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-2xl text-white">AVIGNON <span className="text-club-yellow">HANDBALL</span></p>
            <p className="font-subtitle text-club-text-muted mt-2">{slogan||"La Force d’un Clan"}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/rejoindre" className="ah-nav-item ah-nav-join">Nous rejoindre</Link>
            <Link href="/contact" className="ah-nav-item">Nous contacter</Link>
          </div>
        </div>
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 font-subtitle text-sm text-club-text">
          {groups.map(g=><div key={g.title}>
            <p className="uppercase tracking-wide text-club-yellow mb-2">{g.title}</p>
            <ul className="space-y-1">
              {g.links.map(n=><li key={n.href}><Link href={safeLink(n.href)} className="hover:text-club-yellow">{n.title}</Link></li>)}
            </ul>
          </div>)}
          <div><p className="uppercase tracking-wide text-club-yellow mb-2">Informations</p><ul className="space-y-1">
            <li><Link href="/mentions-legales" className="hover:text-club-yellow">Mentions légales</Link></li>
            <li><Link href="/mentions-legales#credits-photos" className="hover:text-club-yellow">Crédits photos</Link></li>
            <li><Link href="/confidentialite" className="hover:text-club-yellow">Confidentialité</Link></li>
          </ul>
          <p className="uppercase tracking-wide text-club-yellow mt-5 mb-3">Nous suivre</p>
          <div className="flex flex-wrap items-center gap-2" onMouseLeave={() => setHoveredSocial(null)}>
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
        </div>
      </Container>

      <div className="border-t border-white/5 py-4">
        <Container>
          <WeekendPhotosLink always={trial}/>
          <p className="font-subtitle text-xs text-club-text-muted text-center">
            {footer||`© ${new Date().getFullYear()} Avignon Handball. Tous droits réservés.`} · v{version}
          </p>
        </Container>
      </div>
    </footer>
  );
}
