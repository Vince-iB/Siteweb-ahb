import Image from "next/image";
import type { Partner } from "@/data/types";

export function PartnerLogo({ partner, className = "" }: { partner: Partner; className?: string }) {
  return (
    <div
      className={`clip-corner flex w-full items-center justify-center bg-white p-4 drop-shadow-[0_8px_20px_rgba(0,0,0,0.15)] ${className}`}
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
}
