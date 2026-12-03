import type { Team } from "../types";

// Real content recovered from the old WordPress "test n3" / N3M team page.
// No confirmed real photos exist yet for these people (see the external-data
// reference note) — PlayerCard/StaffCard fall back to an initials avatar.
export const n3Masculine: Team = {
  slug: "n3-masculine",
  name: "Seniors Masculins",
  category: "Seniors Masculins",
  level: "Nationale 3",
  season: "2026/2027",
  isFlagship: true,
  venue: "Gymnase Gérard Philippe, Avignon",
  trainingSlots: [
    { day: "Mardi", start: "20h", end: "22h" },
    { day: "Mercredi", start: "19h", end: "20h30" },
    { day: "Vendredi", start: "20h30", end: "22h" },
  ],
  teamPhotoUrl: "/images/Equipe-N3.jpg",
  scorencoPreviousNextWidgetId: "194200",
  scorencoRankingWidgetId: "194133",
  staff: [
    { firstName: "Carine", lastName: "Blanc", role: "Entraîneure principale" },
    { firstName: "Charles", lastName: "Noël", role: "Entraîneur adjoint" },
    { firstName: "Ugo", lastName: "Davila", role: "Entraîneur adjoint" },
    { firstName: "Romain", lastName: "Guillot", role: "Préparateur physique" },
  ],
  players: [
    {
      firstName: "Julien",
      lastName: "Castel",
      number: 5,
      position: "pivot",
      age: 27,
      heightCm: 182,
      weightKg: 100,
      hand: "droitier",
    },
  ],
};
