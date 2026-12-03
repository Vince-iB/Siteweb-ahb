import Image from "next/image";
import type { Player } from "@/data/types";

const POSITION_LABEL: Record<Player["position"], string> = {
  gardien: "Gardien",
  ailier: "Ailier",
  arrière: "Arrière",
  "demi-centre": "Demi-centre",
  pivot: "Pivot",
};

export function PlayerCard({ player }: { player: Player }) {
  const initials = `${player.firstName[0]}${player.lastName[0]}`;

  return (
    <div className="group clip-corner relative aspect-[3/4] w-full overflow-hidden bg-club-blue-mid drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
      {player.photoUrl ? (
        <Image
          src={player.photoUrl}
          alt={`${player.firstName} ${player.lastName}`}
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
        className="absolute inset-0 bg-[radial-gradient(ellipse_115%_90%_at_0%_100%,rgba(6,14,48,0.92),transparent_60%)]"
      />

      <span className="absolute top-4 left-4 font-display text-3xl text-club-yellow">
        #{player.number}
      </span>
      {player.isCaptain && (
        <span className="absolute top-4 right-4 rounded-full bg-club-yellow px-2.5 py-1 font-subtitle text-xs font-extrabold uppercase tracking-wide text-club-blue-darkest shadow-md">
          Capitaine
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-display text-2xl leading-none text-white uppercase">{player.lastName}</p>
        <p className="font-subtitle text-sm text-club-text">{player.firstName}</p>
        <p className="font-subtitle text-xs font-semibold uppercase tracking-[0.15em] text-club-yellow-alt mt-2">
          {POSITION_LABEL[player.position]}
        </p>
        <p className="font-sans text-xs text-club-text-muted mt-1">
          {player.age} ans · {player.heightCm} cm · {player.weightKg} kg ·{" "}
          {player.hand === "droitier" ? "Droitier" : "Gaucher"}
        </p>
      </div>
    </div>
  );
}
