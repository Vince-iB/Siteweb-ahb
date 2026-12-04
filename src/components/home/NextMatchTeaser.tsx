import {NativeText} from "@/components/site/VisualPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {today,dateLabel,type SiteMatch} from "@/lib/site";
import Link from "next/link";

export function NextMatchTeaser({matches}:{matches:SiteMatch[]}) {const nextMatch=matches.find(m=>!!m.match_date&&m.match_date>=today()&&m.home_score==null&&m.away_score==null);
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="stripes-dark clip-corner relative overflow-hidden p-8 sm:p-12 text-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            <p className="font-subtitle text-sm tracking-[0.3em] text-club-yellow uppercase flex items-center justify-center gap-2">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              <NativeText field="matchTitle">Prochain match</NativeText>
            </p>
            {nextMatch ? (
              <>
                <p className="font-display uppercase text-3xl sm:text-4xl text-white mt-3">
                  {nextMatch.home_name} — {nextMatch.away_name}
                </p>
                <p className="font-subtitle text-club-text-muted mt-2">
                  {dateLabel(nextMatch.match_date)} · {nextMatch.match_time?.slice(0,5)||"Horaire à confirmer"} · {nextMatch.venue||nextMatch.city}
                </p><Link href={`/matchs/${nextMatch.id}`} className="inline-block mt-3 text-club-yellow underline">Fiche du match →</Link>
              </>
            ) : (
              <p className="font-sans text-club-text-muted mt-3 max-w-md mx-auto">
                Aucun prochain match publié.
              </p>
            )}
            <Link href="/matchs" className="inline-block mt-4 text-club-yellow">Tous les matchs et résultats →</Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
