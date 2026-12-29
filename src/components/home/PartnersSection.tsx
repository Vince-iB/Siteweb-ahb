"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PartnerLogo } from "@/components/partners/PartnerLogo";
import { InstitutionalPartners } from "@/components/partners/InstitutionalPartners";
import { groupPartners } from "@/lib/partnerGroups";
import { drawNext } from "@/lib/logoDraw";
import type {Partner} from "@/data/types";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const BATCH_SIZE = 4;

/** Les logos défilent seuls, quatre par quatre, dans un ordre tiré au hasard. Une souris posée dessus les arrête. */
export function PartnersSection({partners,seconds=4}:{partners:Partner[];seconds?:number}) {
  const {institutional,other}=useMemo(()=>groupPartners(partners) as {institutional:Partner[];other:Partner[]},[partners]);
  const [draw,setDraw]=useState<{turn:number;shown:Partner[];waiting:Partner[]}>(()=>({turn:0,shown:other.slice(0,BATCH_SIZE),waiting:[]}));
  const [hovering,setHovering]=useState(false);
  const [focused,setFocused]=useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const next=()=>setDraw(d=>({turn:d.turn+1,...drawNext(other,d.waiting,d.shown,BATCH_SIZE)}));
    // Le serveur affiche toujours les mêmes logos : premier tirage dès l'ouverture de la page.
    if(draw.turn===0){const first=setTimeout(next,0);return()=>clearTimeout(first);}
    if (other.length<=BATCH_SIZE || hovering || focused) return;
    const timer = setTimeout(next, Math.max(1,Number(seconds)||4)*1000);
    return () => clearTimeout(timer);
  }, [other, draw.turn, hovering, focused, seconds]);

  if (partners.length === 0) return null;

  const current = draw.shown;

  return (
    <section className="ah-home-partners">
      <Container>
        <SectionTitle visualTitle="partnersTitle" visualEyebrow="partnersEyebrow" eyebrow="Ils nous soutiennent" title="NOS PARTENAIRES" />

        <InstitutionalPartners partners={institutional} titled={false}/>
        {other.length>0&&<div
          className="ah-home-partners-grid relative min-w-0 max-w-full overflow-hidden"
          onPointerEnter={e=>{if(e.pointerType==='mouse')setHovering(true)}}
          onPointerLeave={() => setHovering(false)}
          onFocusCapture={()=>setFocused(true)}
          onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}
        >
          {prefersReducedMotion ? (
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {current.map((partner) => (
                <PartnerLogo key={partner.id||partner.name} partner={partner} />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div
                key={draw.turn}
                initial={{ x: "-100%", opacity: 0.9 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.9 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="grid grid-cols-2 sm:grid-cols-4"
              >
                {current.map((partner) => (
                  <PartnerLogo key={partner.id||partner.name} partner={partner} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>}

        <div className="ah-home-partners-more text-center">
          <Link
            href="/partenaires"
            className="inline-flex items-center gap-2 rounded-full border border-club-blue/20 px-5 py-2.5 font-subtitle text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:border-club-gold hover:text-club-gold"
          >
            Découvrir nos partenaires
            <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
