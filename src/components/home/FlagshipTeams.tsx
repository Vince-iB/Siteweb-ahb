import {NativeText} from "@/components/site/VisualPage";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import type {TeamSummary} from "@/data/types";
import type { TeamGroup } from "@/data/types";

const GROUP_LABEL: Record<TeamGroup, string> = {
  feminines: "Féminines",
  masculins: "Masculins",
  loisirs: "Loisirs",
};

export function FlagshipTeams({seniorsTeams}:{seniorsTeams:TeamSummary[]}) {
  const flagshipTeams = seniorsTeams.filter((team) => team.isFlagship);

  if(!flagshipTeams.length)return null;
  return (
    <section className="ah-home-teams stripes-dark relative overflow-hidden py-20 sm:py-28">
      <Container className="relative">
        <SectionTitle visualTitle="teamsTitle" visualEyebrow="teamsEyebrow" eyebrow="En Nationale 3" title="NOS ÉQUIPES FANIONS" align="left" theme="dark" />

        <div className="flex flex-wrap items-end justify-between gap-6 mt-4">
          <p className="font-sans text-club-text max-w-xl leading-relaxed">
            <NativeText field="teamsText">Nos seniors féminines et masculins, à suivre toute la saison.</NativeText>
          </p>
          <Link
            href="/seniors"
            className="shrink-0 font-subtitle text-sm font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:text-club-yellow"
          >
            Toutes les équipes <i className="fa-solid fa-arrow-up-right-from-square ml-1 text-xs" aria-hidden="true" />
          </Link>
        </div>

        <div className="ah-home-teams-grid grid gap-6 lg:grid-cols-3 mt-12">
          {flagshipTeams.map((team, i) => (
            <Reveal key={team.slug} delay={i * 0.1}>
              <Link
                href={team.href ?? "/seniors"}
                className="ah-home-team-card group block aspect-[3/4] w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-club-yellow focus-visible:outline-offset-4"
              >
                <div className="ah-home-team-photo clip-corner relative h-full w-full overflow-hidden bg-club-blue-mid">
                  {team.photoUrl ? (
                    <Image
                      src={team.photoUrl}
                      alt={`Photo de l'équipe ${team.name}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-500 ease-out group-hover:scale-105"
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
                          className="pointer-events-none absolute right-1/2 bottom-0 h-[85%] w-auto translate-x-1/2 drop-shadow-2xl"
                        />
                      )}
                    </div>
                  )}

                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-club-blue-darkest/95 via-club-blue-darkest/40 to-transparent"
                  />

                  <span aria-hidden className="absolute top-4 right-5 font-display text-5xl text-white/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-10 sm:px-6 sm:pb-6">
                    <p className="font-subtitle text-xs font-semibold uppercase tracking-[0.15em] text-club-yellow-alt">
                      Équipe phare · {GROUP_LABEL[team.group]}
                    </p>
                    <p className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] tracking-wide text-white mt-1">
                      {team.name}
                    </p>
                    {team.summary && (
                      <p className="font-sans text-sm text-club-text mt-2">{team.summary}</p>
                    )}
                    <p className="font-subtitle text-xs font-semibold uppercase tracking-[0.15em] text-white mt-4 flex items-center gap-2 transition-colors group-hover:text-club-yellow">
                      {team.href ? "Découvrir l'équipe" : "Voir toutes les équipes"}
                      <i className="fa-solid fa-arrow-up-right text-xs" aria-hidden="true" />
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
