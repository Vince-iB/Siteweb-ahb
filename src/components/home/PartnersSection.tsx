"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PartnerLogo } from "@/components/partners/PartnerLogo";
import { InstitutionalPartners } from "@/components/partners/InstitutionalPartners";
import { groupPartners } from "@/lib/partnerGroups";
import type {Partner} from "@/data/types";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const BATCH_SIZE = 4;


function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size));
  return chunks;
}

export function PartnersSection({partners,seconds=4}:{partners:Partner[];seconds?:number}) {
  const {institutional,other}=groupPartners(partners);
  const batches = chunk(other, BATCH_SIZE);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering,setHovering]=useState(false);
  const [focused,setFocused]=useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    if (batches.length <= 1 || paused || hovering || focused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % batches.length);
    }, Math.max(1,Number(seconds)||4)*1000);
    return () => clearInterval(timer);
  }, [batches.length, paused, hovering, focused, prefersReducedMotion,seconds]);

  if (partners.length === 0) return null;

  const current = batches[index] ?? batches[0] ?? [];

  return (
    <section className="ah-home-partners py-20 sm:py-28">
      <Container>
        <SectionTitle visualTitle="partnersTitle" visualEyebrow="partnersEyebrow" eyebrow="Ils nous soutiennent" title="NOS PARTENAIRES" />

        <InstitutionalPartners partners={institutional}/>
        {other.length>0&&<div
          className="ah-home-partners-grid relative mt-12 min-w-0 max-w-full overflow-hidden"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocusCapture={()=>setFocused(true)}
          onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}
        >
          {prefersReducedMotion ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {current.map((partner) => (
                <PartnerLogo key={partner.id||partner.name} partner={partner} className="h-24" />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={{ x: "-100%", opacity: 0.9 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.9 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-6"
              >
                {current.map((partner) => (
                  <PartnerLogo key={partner.id||partner.name} partner={partner} className="h-24" />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>}

        {batches.length>1&&<div className="flex justify-center gap-3 mt-4"><button type="button" aria-label="Précédent" onClick={()=>{setPaused(true);setIndex(i=>(i-1+batches.length)%batches.length)}}>←</button>{!prefersReducedMotion&&<button type="button" onClick={()=>setPaused(v=>!v)}>{paused?"Reprendre":"Pause"}</button>}<button type="button" aria-label="Suivant" onClick={()=>{setPaused(true);setIndex(i=>(i+1)%batches.length)}}>→</button></div>}<div className="text-center mt-8">
          <Link
            href="/partenaires"
            className="inline-flex items-center gap-2 rounded-full border border-club-blue/20 px-6 py-3 font-subtitle text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:border-club-gold hover:text-club-gold"
          >
            Découvrir nos partenaires
            <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
