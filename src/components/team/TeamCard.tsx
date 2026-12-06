import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { TeamSummary } from "@/data/types";

function CardShell({
  href,
  size,
  children,
}: {
  href?: string;
  size: "lg" | "md" | "full" | "wide";
  children: ReactNode;
}) {
  const aspect =
    size === "full"
      ? "aspect-[21/9]"
      : size === "lg"
        ? "aspect-[4/3]"
        : size === "wide"
          ? "aspect-[2/1]"
          : "aspect-[16/10]";
  const innerClassName = "clip-corner relative h-full w-full overflow-hidden bg-club-blue-mid";

  if (href) {
    return (
      <Link
        href={href}
        className={`group block ${aspect} w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-club-yellow focus-visible:outline-offset-4`}
      >
        <div className={innerClassName}>{children}</div>
      </Link>
    );
  }

  // No dedicated page yet: render as a static card (no hover lift / focus
  // ring / group-hover image effects) so it doesn't look clickable.
  return (
    <div className={`block ${aspect} w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]`}>
      <div className={innerClassName}>{children}</div>
    </div>
  );
}

export function TeamCard({
  team,
  size = "md",
  badge = true,
}: {
  team: TeamSummary;
  size?: "lg" | "md" | "full" | "wide";
  badge?: boolean;
}) {
  const nameSize =
    size === "lg" ? "text-4xl sm:text-5xl" : size === "full" ? "text-4xl sm:text-5xl" : "text-3xl";

  return (
    <CardShell href={team.href} size={size}>
      {team.photoUrl ? (
        <Image
          src={team.photoUrl}
          alt={`Photo de l'équipe ${team.name}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover grayscale-0 transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-[85%]"
        />
      ) : (
        <div className="absolute inset-0 transition duration-500 ease-out group-hover:scale-105">
          <Image src="/images/fond2.png" alt="" aria-hidden fill className="object-cover" />
          {team.shieldUrl && (
            <Image
              src={team.shieldUrl}
              alt=""
              aria-hidden
              width={420}
              height={500}
              className={
                size === "full"
                  ? "pointer-events-none absolute right-[3%] sm:right-[6%] bottom-0 h-[135%] w-auto drop-shadow-2xl"
                  : "pointer-events-none absolute right-1/2 bottom-0 h-[85%] w-auto translate-x-1/2 drop-shadow-2xl"
              }
            />
          )}
        </div>
      )}

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-club-blue-darkest/95 via-club-blue-darkest/30 to-transparent"
      />

      {badge && team.isFlagship && (
        <span className="absolute top-4 left-4 z-10 rounded-full bg-club-yellow px-2.5 py-1 font-subtitle text-xs font-extrabold tracking-wide text-club-blue-darkest uppercase shadow-md">
          Équipe fanion
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-10 sm:px-6 sm:pb-6">
        <p
          className={`font-display ${nameSize} uppercase leading-[0.9] tracking-wide text-white drop-shadow-sm`}
        >
          {team.name}
        </p>
        <p className="font-subtitle text-sm font-semibold uppercase tracking-[0.15em] text-club-yellow-alt mt-1">
          {team.level}
        </p>
        {team.hoverTagline && (
          <p
            className={
              team.photoUrl
                ? "font-subtitle text-sm text-white/0 italic transition-colors duration-300 group-hover:text-white/85 [@media(hover:none)]:text-white/85 mt-1"
                : "font-subtitle text-sm text-white/85 italic mt-1"
            }
          >
            {team.hoverTagline}
          </p>
        )}
      </div>
    </CardShell>
  );
}
