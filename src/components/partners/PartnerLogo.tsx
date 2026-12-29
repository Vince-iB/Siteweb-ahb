"use client";
import { partnerHref } from "@/lib/teamLinks";
import Image from "next/image";
import Link from "next/link";
import type { Partner } from "@/data/types";
import { usePartnerSeen } from "@/lib/stats";

export function PartnerLogo({ partner, className = "" }: { partner: Partner; className?: string }) {
  const seen = usePartnerSeen<HTMLAnchorElement>(partner.id);
  const logo = (
    <div
      className={`ah-partner-card-logo flex w-full items-center justify-center bg-white p-4 drop-shadow-[0_8px_20px_rgba(0,0,0,0.15)] ${className}`}
    >
      {partner.logoUrl ? (
        <Image
          src={partner.logoUrl}
          alt={partner.name}
          width={160}
          height={80}
          className="h-full w-full object-contain"
        />
      ) : (
        <p className="font-subtitle text-sm font-semibold uppercase tracking-wide text-ink-muted text-center">
          {partner.name}
        </p>
      )}
    </div>
  );
  return partner.id ? <Link ref={seen} data-stat-partner={partner.id} href={partnerHref(partner)} className="block focus-visible:outline-2 focus-visible:outline-club-gold" aria-label={`Découvrir ${partner.name}`}>{logo}</Link> : logo;
}
