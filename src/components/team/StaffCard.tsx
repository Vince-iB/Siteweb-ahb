import Image from "next/image";
import type { StaffMember } from "@/data/types";

export function StaffCard({ member }: { member: StaffMember }) {
  const initials = `${member.firstName[0]}${member.lastName[0]}`;

  return (
    <div className="clip-corner relative aspect-[3/4] w-full overflow-hidden bg-club-blue-mid drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
      {member.photoUrl ? (
        <Image
          src={member.photoUrl}
          alt={`${member.firstName} ${member.lastName}`}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
        />
      ) : (
        <>
          <Image src="/images/fond2.png" alt="" aria-hidden fill className="object-cover" />
          <p
            aria-hidden
            className="absolute inset-0 flex items-center justify-center font-display text-7xl text-white/15"
          >
            {initials}
          </p>
        </>
      )}

      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_110%_85%_at_0%_100%,rgba(6,14,48,0.9),transparent_55%)]"
      />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-display text-xl leading-none text-white uppercase">{member.lastName}</p>
        <p className="font-subtitle text-sm text-club-text">{member.firstName}</p>
        <p className="font-subtitle text-xs font-semibold uppercase tracking-[0.15em] text-club-yellow-alt mt-1.5">
          {member.role}
        </p>
      </div>
    </div>
  );
}
