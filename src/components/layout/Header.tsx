"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { CircleScribble } from "@/components/ui/CircleScribble";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Le Projet Club", href: "/projet-club" },
  { label: "Ah'Kademie", href: "/ahkademie" },
  { label: "Seniors", href: "/seniors" },
  { label: "Entraînements", href: "/entrainements" },
  { label: "Actualités", href: "/actualites" },
  { label: "Matchs", href: "/matchs" },
  { label: "Partenaires", href: "/partenaires" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

import {safeImage,safeLink} from "@/lib/sitePresentation";
export function Header({navigation=[],logo}:{navigation?:{title:string;href:string}[];logo?:string}) {
const links=navigation.length?navigation.map(n=>({label:n.title,href:safeLink(n.href)})):[...NAV_LINKS];
if(!links.some(n=>n.href==='/entrainements')){const i=links.findIndex(n=>n.href==='/seniors');links.splice(i<0?links.length:i+1,0,{label:'Entraînements',href:'/entrainements'});}
if(!links.some(n=>n.href.replace(/\/$/,'')==='/organigramme')){const i=links.findIndex(n=>n.href==='/projet-club');links.splice(i<0?links.length:i+1,0,{label:'Organigramme',href:'/organigramme'});}
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useSafeReducedMotion();

  const activeHref = links.find((link) => isActivePath(pathname, link.href))?.href;
  const highlightedHref = hovered ?? activeHref;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-club-yellow/80 bg-club-blue-darkest/95 backdrop-blur">
      <Container className="ah-header-inner flex h-20 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <img src={safeImage(logo,"/images/logo-club.png")} alt="Avignon Handball" className="h-12 w-auto max-w-[180px] object-contain" onError={e=>{if(!e.currentTarget.src.endsWith("/images/logo-club.png"))e.currentTarget.src="/images/logo-club.png"}}/>
        </Link>

        <nav className="hidden min-[1280px]:flex items-center gap-0" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHovered(link.href)}
                aria-current={active ? "page" : undefined}
                className="relative px-2 py-2 font-subtitle text-sm uppercase tracking-wide whitespace-nowrap"
              >
                {highlightedHref === link.href && (
                  <CircleScribble
                    animate={!prefersReducedMotion}
                    className="pointer-events-none absolute inset-0 scale-110 text-club-yellow"
                  />
                )}
                <span
                  className={`relative transition-colors ${
                    active ? "text-club-yellow" : "text-club-text hover:text-club-yellow"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="min-[1280px]:hidden flex h-10 w-10 items-center justify-center text-white"
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"} text-xl`} aria-hidden="true" />
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" className="min-[1280px]:hidden border-t border-white/5 bg-club-blue-darkest max-h-[calc(100dvh-5rem)] overflow-y-auto">
          <Container className="flex flex-col py-4">
            {links.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-3 font-subtitle text-base uppercase tracking-wide transition-colors ${
                    active ? "bg-club-yellow/15 text-club-yellow" : "text-club-text hover:text-club-yellow"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </Container>
        </nav>
      )}
    </header>
  );
}
